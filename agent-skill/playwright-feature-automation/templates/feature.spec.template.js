// FR-xx <Tên chức năng> — data-driven Playwright tests.
// Test data: ../test-data/<slug>.json (no inline test data in this file).
// Assertion patterns used (keep at least 3, list the real ones here):
//   1. Navigation/URL        expect(page).toHaveURL(...)
//   2. Visibility + text     expect(locator).toBeVisible() / toContainText(...)
//   3. Element count         expect(locator).toHaveCount(n)
//   4. Captured values       expect(calls).toBe(0) / expect(number).toBe(...)
//
// Copy to automation/tests/<slug>.spec.js, rename <slug>, replace every
// TODO with real page objects / locators found while surveying the SUT.

import { test, expect } from '@playwright/test';
import { loadTestData } from '../utils/load-test-data.js';
import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
// import { parseVnd } from '../utils/money.js';          // compare money as numbers
// import { apiLogin, adminLogin } from '../utils/api.js'; // sign in outside the browser
// import { fillDates } from '../utils/dates.js';          // {yesterday}/{today}/{tomorrow}

const cases = await loadTestData('<slug>.json');

/** Resolve {uid} so the three browsers never share the same data. */
function resolveInput(input = {}, projectName) {
  const uid = uniqueSuffix(projectName);
  return Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, fillPlaceholders(value, uid)])
  );
}

test.describe('FR-xx <Tên chức năng>', () => {
  for (const tc of cases) {
    test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
      testInfo.annotations.push(
        { type: 'spec', description: tc.specRef },
        { type: 'technique', description: tc.technique }
      );
      if (tc.exploratory) {
        testInfo.annotations.push({ type: 'exploratory (not required by the spec)', description: tc.exploratory });
      }
      if (tc.expected.inconclusiveUnless) {
        const { control, reason } = tc.expected.inconclusiveUnless;
        testInfo.annotations.push({ type: `conclusive only if ${control} passes`, description: reason });
      }

      const input = resolveInput(tc.input, testInfo.project.name);

      // Count the requests a negative case must NOT send (form-blocked vs. server-rejected).
      let apiCalls = 0;
      page.on('request', (req) => {
        if (req.url().includes('/api/TODO')) apiCalls += 1;
      });

      await page.goto('/'); // TODO: open the page through its page object

      switch (tc.expected.outcome) {
        case 'TODO-positive': {
          // Assert the positive, observable result first (URL, row, count, number).
          // await expect(page).toHaveURL(/\/expected$/);
          break;
        }

        case 'rejected': {
          // 1) Synchronise on something that CHANGES (error message / API response) …
          // await expect(page.getByText(new RegExp(tc.expected.message, 'i'))).toBeVisible();
          // 2) … only then assert that nothing else happened.
          // expect(apiCalls, 'blocked before reaching the API').toBe(0);
          break;
        }

        default:
          throw new Error(`Unknown outcome "${tc.expected.outcome}" in ${tc.id}`);
      }
    });
  }
});
