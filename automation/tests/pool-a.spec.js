// FR-01 Account registration (Pool A) — data-driven Playwright tests.
// Test data: ../test-data/pool-a.json (no inline test data in this file).
// Assertion patterns used:
//   1. Navigation/URL assertions        expect(page).toHaveURL(...)
//   2. Visibility + text assertions     expect(locator).toBeVisible() / toContainText(regex)
//   3. Element-count assertions         expect(locator).toHaveCount(n)
//   4. DOM-property assertions          expect(locator).toHaveJSProperty('validationMessage', ...)
//   5. Value assertions on captured data expect(registerCalls).toBe(0)

import { test, expect } from '@playwright/test';
import { loadTestData } from '../utils/load-test-data.js';
import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';

const cases = await loadTestData('pool-a.json');

/** Resolve {uid} placeholders so each browser project uses its own emails. */
function resolveInput(input, projectName) {
  const uid = uniqueSuffix(projectName);
  return Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, fillPlaceholders(value, uid)])
  );
}

test.describe('FR-01 Account registration (Pool A)', () => {
  for (const tc of cases) {
    test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
      testInfo.annotations.push(
        { type: 'spec', description: tc.specRef },
        { type: 'technique', description: tc.technique }
      );
      // A rejection only proves the rule under test if the valid control case
      // is accepted; flag such cases in the report instead of hiding the caveat.
      if (tc.expected.inconclusiveUnless) {
        const { control, reason } = tc.expected.inconclusiveUnless;
        testInfo.annotations.push({ type: `conclusive only if ${control} passes`, description: reason });
      }

      const input = resolveInput(tc.input, testInfo.project.name);
      const register = new RegisterPage(page);

      let registerCalls = 0;
      page.on('request', (req) => {
        if (req.method() === 'POST' && req.url().endsWith('/api/register')) registerCalls += 1;
      });

      await register.open();

      switch (tc.expected.outcome) {
        case 'redirect-login': {
          await register.fill(input);
          await register.submit();
          await expect(page, 'valid data must redirect to /login').toHaveURL(/\/login$/);
          await expect(register.errorAlert).toHaveCount(0);
          break;
        }

        case 'register-then-login': {
          await register.fill(input);
          await register.submit();
          await expect(page, 'registration must redirect to /login first').toHaveURL(/\/login$/);

          const login = new LoginPage(page);
          await login.signIn(input.email, input.password);
          await expect(page).toHaveURL(/\/$/);
          await expect(page.getByRole('banner')).toContainText(tc.expected.greeting);
          break;
        }

        case 'rejected': {
          await register.fill(input);
          await register.submit();
          await expect(register.errorAlert).toBeVisible();
          await expect(register.errorAlert).toContainText(new RegExp(tc.expected.errorPattern, 'i'));
          await expect(page).toHaveURL(/\/register$/);
          break;
        }

        case 'blocked-required': {
          await register.fill(input);
          await register.submit();
          const target = register.field(tc.expected.field);
          // The browser's native required-field check must block submission.
          await expect(target).not.toHaveJSProperty('validationMessage', '');
          expect(await target.evaluate((el) => el.validity.valueMissing)).toBe(true);
          expect(registerCalls, 'no /api/register request may be sent').toBe(0);
          await expect(page).toHaveURL(/\/register$/);
          break;
        }

        case 'confirm-field-present': {
          await expect(register.form.locator('input[type="password"]')).toHaveCount(2);
          await expect(register.form.locator('label', { hasText: tc.expected.label })).toBeVisible();
          break;
        }

        default:
          throw new Error(`Unknown expected outcome "${tc.expected.outcome}" in ${tc.id}`);
      }
    });
  }
});
