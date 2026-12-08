// FR-17 Coupon management CRUD (Pool C, admin) — data-driven Playwright tests.
// Test data: ../test-data/pool-c.json (no inline test data in this file).
// Admin credentials come from .env and are used only through Node fetch,
// outside the browser and the request fixture, so they never enter a trace.
// Assertion patterns used:
//   1. Row cell texts               expect(row.getByRole('cell')).toHaveText([...])
//   2. Visibility / count           expect(row).toBeVisible() / toHaveCount(n)
//   3. HTTP status                  expect(response.status()).toBeGreaterThanOrEqual(400)
//   4. Persisted object             expect(stored).toMatchObject({...}) / toBeUndefined()
//   5. Form validity (DOM property) expect(input).not.toHaveJSProperty('validationMessage', '')
//   6. Captured dialogs / requests  expect.poll(() => dialogs.length), expect(createCalls).toBe(0)

import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { loadTestData } from '../utils/load-test-data.js';
import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
import { AdminCouponPage } from '../pages/AdminCouponPage.js';

const cases = await loadTestData('pool-c.json');
const { nonAdminUser } = JSON.parse(
  await readFile(new URL('../test-data/pool-c.json', import.meta.url), 'utf8')
);
const API = process.env.API_BASE_URL || 'http://localhost:3000';
const CREATE_PATH = '/api/admin/coupons';

async function apiLogin(email, password) {
  const res = await fetch(`${API}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error(`Login failed for ${email}: HTTP ${res.status}`);
  return (await res.json()).token;
}

async function listCoupons(token) {
  const res = await fetch(`${API}/api/coupons`, { headers: { Authorization: `Bearer ${token}` } });
  return res.json();
}

async function createCouponViaApi(token, coupon) {
  return fetch(`${API}${CREATE_PATH}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(coupon)
  });
}

/** Resolve {uid}; the admin form upper-cases codes, so the API data does too. */
function resolveInput(input, projectName) {
  const uid = uniqueSuffix(projectName);
  const resolved = { ...input };
  if (typeof resolved.code === 'string') resolved.code = fillPlaceholders(resolved.code, uid).toUpperCase();
  return resolved;
}

let adminToken;

test.beforeAll(async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in automation/.env');
  adminToken = await apiLogin(ADMIN_EMAIL, ADMIN_PASSWORD);
});

test.describe('FR-17 Coupon management CRUD (Pool C)', () => {
  // The list formats amounts with toLocaleString(); pin the locale so the
  // expected "200,000 ₫" text is the same in every browser.
  test.use({ locale: 'en-US' });

  for (const tc of cases) {
    test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
      testInfo.annotations.push(
        { type: 'spec', description: tc.specRef },
        { type: 'technique', description: tc.technique }
      );
      const input = resolveInput(tc.input, testInfo.project.name);
      const { expected } = tc;
      const findStored = async () => (await listCoupons(adminToken)).find((c) => c.code === input.code);

      // ---------------- API-level cases ----------------
      if (tc.via === 'api' || tc.via === 'api-as-user') {
        let token = adminToken;
        if (tc.via === 'api-as-user') {
          const uid = uniqueSuffix(testInfo.project.name);
          const user = { ...nonAdminUser, email: fillPlaceholders(nonAdminUser.email, uid) };
          await fetch(`${API}/api/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
          });
          token = await apiLogin(user.email, user.password);
        }
        const res = await createCouponViaApi(token, input);
        const body = await res.text();
        const stored = await findStored();
        if (expected.outcome === 'api-forbidden') {
          expect.soft(expected.statusOneOf, `API answered HTTP ${res.status} ${body}`).toContain(res.status);
        } else {
          expect.soft(res.status, `API answered HTTP ${res.status} ${body}`).toBeGreaterThanOrEqual(400);
        }
        expect(stored, `coupon must not be stored, found ${JSON.stringify(stored)}`).toBeUndefined();
        return;
      }

      // ---------------- Admin UI cases ----------------
      if (expected.outcome === 'deleted') {
        const res = await createCouponViaApi(adminToken, input);
        expect(res.ok, 'setup: create the coupon to delete').toBeTruthy();
      }

      const admin = new AdminCouponPage(page);
      const dialogs = [];
      page.on('dialog', async (dialog) => {
        dialogs.push(dialog.message());
        await dialog.accept();
      });
      let createCalls = 0;
      page.on('request', (req) => {
        if (req.method() === 'POST' && req.url().endsWith(CREATE_PATH)) createCalls += 1;
      });
      await admin.open(adminToken);

      const submitAndWaitForApi = async () => {
        const responsePromise = page.waitForResponse(
          (r) => r.url().endsWith(CREATE_PATH) && r.request().method() === 'POST'
        );
        await admin.submitButton.click();
        return responsePromise;
      };

      switch (expected.outcome) {
        case 'created': {
          await admin.fillForm(input);
          const res = await submitAndWaitForApi();
          expect(res.ok(), `create API answered HTTP ${res.status()}`).toBeTruthy();
          const row = admin.rowFor(input.code);
          await expect(row).toBeVisible();
          await expect(row.getByRole('cell')).toHaveText([input.code, ...expected.row, 'Xóa']);
          break;
        }

        case 'stored': {
          await admin.fillForm(input);
          const res = await submitAndWaitForApi();
          expect(res.ok()).toBeTruthy();
          await expect(admin.rowFor(input.code)).toBeVisible();
          expect(await findStored()).toMatchObject({ code: input.code, ...expected.stored });
          break;
        }

        case 'list-shows': {
          for (const code of expected.codes) {
            await expect(admin.rowFor(code), `seeded coupon ${code} listed`).toBeVisible();
          }
          await expect(admin.rowFor(expected.expiredCode)).toContainText(expected.expiredLabel);
          await expect(admin.rowFor('SAVE10')).not.toContainText(expected.expiredLabel);
          break;
        }

        case 'deleted': {
          const row = admin.rowFor(input.code);
          await expect(row).toBeVisible();
          await row.getByRole('button', { name: 'Xóa' }).click();
          await expect(row).toHaveCount(0);
          expect(await findStored(), 'coupon must be gone from the API').toBeUndefined();
          break;
        }

        case 'rejected': {
          await admin.fillForm(input);
          const res = await submitAndWaitForApi();
          expect(res.status(), `create API answered HTTP ${res.status()} (value was accepted)`).toBeGreaterThanOrEqual(400);
          await expect.poll(() => dialogs.length, { message: 'an error message must be shown' }).toBeGreaterThan(0);
          await expect(admin.rowFor(input.code)).toHaveCount(expected.rowCountForCode);
          break;
        }

        case 'blocked-by-form': {
          await admin.fillForm(input);
          await admin.submitButton.click();
          const field = admin.fieldInput(expected.field);
          await expect(field).not.toHaveJSProperty('validationMessage', '');
          expect(await field.evaluate((el) => el.validity.valid)).toBe(false);
          expect(createCalls, 'no create request may be sent').toBe(0);
          if (input.code) await expect(admin.rowFor(input.code)).toHaveCount(0);
          break;
        }

        default:
          throw new Error(`Unknown expected outcome "${expected.outcome}" in ${tc.id}`);
      }
    });
  }
});
