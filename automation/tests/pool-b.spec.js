// FR-09 Discount coupons (Pool B) — data-driven Playwright tests.
// Test data: ../test-data/pool-b.json (no inline test data in this file).
// Assertion patterns used:
//   1. Visibility / text           expect(locator).toBeVisible() / toContainText(regex)
//   2. Numeric value from the UI   expect(parseVnd(text)).toBe(n)
//   3. Element state               expect(button).toBeDisabled()
//   4. Navigation                  expect(page).toHaveURL(...)
//   5. API / persisted state       expect(order.total_amount).toBe(n), expect([401, 403]).toContain(status)
//   6. Captured browser dialog     expect(dialogMessage).toMatch(regex)
//   7. Form value                  expect(totalInput).toHaveValue(cart subtotal)

import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { loadTestData } from '../utils/load-test-data.js';
import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
import { parseVnd } from '../utils/money.js';
import { API, registerUser, adminLogin, createCoupon } from '../utils/api.js';
import { fillDates } from '../utils/dates.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage, CartPage, CheckoutPage } from '../pages/ShopPages.js';

const cases = await loadTestData('pool-b.json');
const { user: userTemplate } = JSON.parse(
  await readFile(new URL('../test-data/pool-b.json', import.meta.url), 'utf8')
);

/** Register a throwaway user through the API so coupon usage starts at zero. */
async function createUser(projectName) {
  const uid = uniqueSuffix(projectName);
  const user = {
    name: userTemplate.name,
    email: fillPlaceholders(userTemplate.email, uid),
    password: userTemplate.password
  };
  await registerUser(user);
  return user;
}

async function signIn(page, user) {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn(user.email, user.password);
  await expect(page.getByRole('banner')).toContainText(`Chào, ${user.name}`);
}

/** Home -> add product -> cart -> checkout, using in-app links only. */
async function goToCheckout(page) {
  const home = new HomePage(page);
  await home.addFirstProductToCart();
  await home.openCart();
  await new CartPage(page).proceedToCheckout();
  const checkout = new CheckoutPage(page);
  await checkout.waitForLoaded();
  return checkout;
}

/**
 * Create the coupon a case needs (for example one that expires today) through
 * the admin API. {uid} and {today}/{tomorrow} are resolved at run time.
 */
async function createSetupCoupon(template, projectName) {
  const coupon = { ...template };
  coupon.code = fillPlaceholders(coupon.code, uniqueSuffix(projectName)).toUpperCase();
  coupon.expired_at = fillDates(coupon.expired_at);
  const res = await createCoupon(await adminLogin(), coupon);
  expect(res.ok, `setup coupon ${coupon.code} must be created`).toBeTruthy();
  return coupon.code;
}

/** Complete `times` orders with the same code so its usage count is set up. */
async function useCodeInCompletedOrders(page, checkout, tc, code, times) {
  for (let i = 0; i < times; i += 1) {
    await checkout.setTotal(tc.total);
    await checkout.applyCode(code);
    await expect(checkout.successMessage, `setup order ${i + 1} must accept ${code}`).toBeVisible();
    await checkout.confirmOrder();
    await checkout.backHomeButton.click();
    const home = new HomePage(page);
    await home.openCart(); // the cart is not cleared after checkout
    await new CartPage(page).proceedToCheckout();
    await checkout.waitForLoaded();
  }
}

test.describe('FR-09 Discount coupons (Pool B)', () => {
  for (const tc of cases) {
    test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page, request }, testInfo) => {
      testInfo.annotations.push(
        { type: 'spec', description: tc.specRef },
        { type: 'technique', description: tc.technique }
      );
      const { expected } = tc;
      if (tc.exploratory) {
        testInfo.annotations.push({ type: 'exploratory (not required by the spec)', description: tc.exploratory });
      }
      if (typeof tc.total === 'number' && tc.session === 'user') {
        testInfo.annotations.push({
          type: 'edited total',
          description: `The total ${tc.total} is typed into the editable checkout field, so this case checks coupon handling for that amount, not how the cart total is computed (see B-21).`
        });
      }

      // ---- Cases that do not need a signed-in checkout page ----
      if (expected.outcome === 'api-requires-auth') {
        const res = await request.post(`${API}/api/apply-coupon`, {
          data: { code: tc.code, total_amount: tc.total }
        });
        expect(expected.statusOneOf, `no-token request returned ${res.status()}`).toContain(res.status());
        return;
      }

      if (expected.outcome === 'guest-blocked') {
        await page.goto('/');
        const home = new HomePage(page);
        await home.addFirstProductToCart();
        await home.openCart();
        const dialogMessage = new Promise((resolve) => {
          page.once('dialog', async (dialog) => {
            resolve(dialog.message());
            await dialog.accept();
          });
        });
        await new CartPage(page).proceedToCheckout();
        expect(await dialogMessage).toMatch(new RegExp(expected.dialogPattern, 'i'));
        await expect(page).toHaveURL(/\/login$/);
        await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toHaveCount(0);
        return;
      }

      // ---- Signed-in checkout cases ----
      const code = tc.setupCoupon ? await createSetupCoupon(tc.setupCoupon, testInfo.project.name) : tc.code;
      const user = await createUser(testInfo.project.name);
      await signIn(page, user);

      if (expected.outcome === 'applied-on-cart') {
        // Real cart path: nothing is typed into the total field.
        const home = new HomePage(page);
        await home.addProductsToCart(tc.cartProducts);
        await home.openCart();
        const cart = new CartPage(page);
        const lines = (await cart.lineTotals()).map(parseVnd);
        expect(lines, 'one cart row per product added').toHaveLength(tc.cartProducts);
        const subtotal = parseVnd(await cart.subtotal.innerText());
        expect(subtotal, 'cart subtotal = sum of the row totals').toBe(lines.reduce((a, b) => a + b, 0));
        await cart.proceedToCheckout();
        const checkout = new CheckoutPage(page);
        await checkout.waitForLoaded();
        await expect(checkout.totalInput, 'checkout starts from the cart subtotal').toHaveValue(String(subtotal));
        await checkout.applyCode(code);
        await expect(checkout.couponSection).toContainText(/Áp dụng thành công/);
        expect(parseVnd(await checkout.savingLine.innerText()), 'discount amount').toBe(expected.discount);
        expect(parseVnd(await checkout.finalLine.innerText()), 'final amount').toBe(subtotal - expected.discount);
        expect(parseVnd(await checkout.grandTotal.innerText()), 'order total shown').toBe(subtotal - expected.discount);
        return;
      }

      const checkout = await goToCheckout(page);
      await useCodeInCompletedOrders(page, checkout, tc, code, tc.priorUses);

      await checkout.setTotal(tc.total);

      switch (expected.outcome) {
        case 'applied': {
          await checkout.applyCode(code);
          // Asserting on the whole section makes a failure show the error the SUT displayed.
          await expect(checkout.couponSection).toContainText(/Áp dụng thành công/);
          expect(parseVnd(await checkout.savingLine.innerText()), 'discount amount').toBe(expected.discount);
          expect(parseVnd(await checkout.finalLine.innerText()), 'final amount').toBe(expected.final);
          expect(parseVnd(await checkout.grandTotal.innerText()), 'order total shown').toBe(expected.final);
          break;
        }

        case 'rejected': {
          await checkout.applyCode(code);
          await expect(checkout.couponSection).toContainText(new RegExp(expected.errorPattern, 'i'));
          await expect(checkout.successMessage).toHaveCount(0);
          expect(parseVnd(await checkout.grandTotal.innerText()), 'total must stay undiscounted').toBe(tc.total);
          break;
        }

        case 'apply-disabled': {
          await checkout.codeInput.fill(code);
          await expect(checkout.applyButton).toBeDisabled();
          break;
        }

        case 'order-saved': {
          await checkout.applyCode(code);
          await expect(checkout.successMessage).toBeVisible();
          await checkout.confirmOrder();
          const token = await page.evaluate(() => localStorage.getItem('token'));
          const res = await request.get(`${API}/api/orders/my-orders`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          expect(res.ok()).toBeTruthy();
          const [latest] = await res.json();
          expect(latest.total_amount, 'saved order total').toBe(expected.final);
          break;
        }

        default:
          throw new Error(`Unknown expected outcome "${expected.outcome}" in ${tc.id}`);
      }
    });
  }
});
