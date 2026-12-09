// FR-05 Product list & search — data-driven Playwright tests.
// Test data: ../test-data/fr-05.json (no inline test data in this file).
// Read-only feature: the tests use the 5 seeded products and never write data.
// Product images come from placehold.co; they are served locally (fixed
// 300x300 SVG) so no test depends on the outside network.
// Assertion patterns used:
//   1. Element count (web-first)     expect(locator).toHaveCount(n)
//   2. Visibility                    expect(locator).toBeVisible() / toBeHidden()
//   3. Accessible name (alt text)    getByRole('img', { name }).count() -> expect(missing).toEqual([])
//   4. Values vs. API                expect(prices).toEqual(apiPrices) via parseVnd, expect(names).toEqual([...])
//   5. Request sent                  expect(searchParams.get('search')).toBe(keyword)
//   6. Computed style / page state   expect(display).toBe('grid'), expect(offenders).toEqual([]), window flag
// Rule used throughout (pitfalls P1): synchronise on one retrying assertion that
// waits for what CHANGES, then check "absence" with one-shot snapshots.

import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { loadTestData } from '../utils/load-test-data.js';
import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
import { parseVnd } from '../utils/money.js';
import { API } from '../utils/api.js';

const cases = await loadTestData('fr-05.json');
const { emptyStateMessage, loadingText } = JSON.parse(
  await readFile(new URL('../test-data/fr-05.json', import.meta.url), 'utf8')
);

const PLACEHOLDER_IMAGE =
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#ccc"/></svg>';

const isProductList = (url) => new URL(url).pathname === '/api/products';
const isSearch = (url) => isProductList(url) && Boolean(new URL(url).searchParams.get('search'));

function resolveInput(input = {}, projectName) {
  const uid = uniqueSuffix(projectName);
  return Object.fromEntries(Object.entries(input).map(([k, v]) => [k, fillPlaceholders(v, uid)]));
}

const sorted = (list) => [...list].sort((a, b) => a.localeCompare(b));

let seeded; // products as the API returns them, the reference for the UI

test.beforeAll(async () => {
  const res = await fetch(`${API}/api/products`);
  expect(res.status, 'GET /api/products must work before FR-05 can be tested').toBe(200);
  seeded = await res.json();
  expect(seeded.length, 'seed data must contain products').toBeGreaterThan(0);
});

test.beforeEach(async ({ page }) => {
  await page.route('https://placehold.co/**', (route) =>
    route.fulfill({ status: 200, contentType: 'image/svg+xml', body: PLACEHOLDER_IMAGE })
  );
});

test.describe('FR-05 Product list & search', () => {
  for (const tc of cases) {
    test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
      testInfo.annotations.push(
        { type: 'spec', description: tc.specRef },
        { type: 'technique', description: tc.technique }
      );
      if (tc.exploratory) {
        testInfo.annotations.push({ type: 'exploratory (not required by the spec)', description: tc.exploratory });
      }

      const input = resolveInput(tc.input, testInfo.project.name);
      const { expected } = tc;

      // No product card has a role or test id: the product name (h2) is the anchor.
      const main = page.getByRole('main');
      const productNames = main.getByRole('heading', { level: 2 });
      const cardOf = (name) => main.getByRole('heading', { level: 2, name, exact: true }).locator('..');
      // The search box has no <label>; the placeholder is its only accessible name.
      const searchBox = page.getByPlaceholder('Tìm kiếm...');
      const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
      const emptyState = main.getByText(new RegExp(emptyStateMessage, 'i'));
      const loading = main
        .getByText(new RegExp(loadingText, 'i'))
        .or(page.getByRole('status'))
        .or(page.getByRole('progressbar'))
        .or(page.locator('[aria-busy="true"]'))
        .first();

      const openHome = async () => {
        await page.goto('/');
        // Synchronise on the full list, so a later search response is not the initial one.
        await expect(productNames).toHaveCount(seeded.length);
      };

      /** Submit a keyword and return the response of the request it triggers. */
      const search = async (query) => {
        const response = page.waitForResponse((r) => isProductList(r.url()));
        await searchBox.fill(query);
        await searchButton.click();
        return response;
      };

      const expectNames = async (names) => {
        await expect(productNames).toHaveCount(names.length);
        expect(sorted(await productNames.allTextContents())).toEqual(sorted(names));
      };

      switch (expected.outcome) {
        case 'listAll': {
          await openHome();
          expect(sorted(await productNames.allTextContents())).toEqual(sorted(seeded.map((p) => p.name)));
          const display = await productNames.first().locator('xpath=../..').evaluate((el) => getComputedStyle(el).display);
          expect(display, 'product cards are laid out in a CSS grid').toBe('grid');
          break;
        }

        case 'cardsFormatted': {
          await openHome();
          // Cards render in one commit with the names openHome() waited for, so read
          // every price once instead of retrying five soft assertions (timeout risk).
          const pattern = new RegExp(expected.pricePattern);
          const shown = [];
          for (const p of seeded) {
            // The price is a <p> without a role: CSS is the only handle.
            const text = (await cardOf(p.name).locator('p').first().textContent()).trim();
            shown.push({ name: p.name, text, value: parseVnd(text) });
          }
          expect(shown.map((s) => s.value), 'price values match the API').toEqual(seeded.map((p) => p.price));
          expect(shown.filter((s) => !pattern.test(s.text)), `prices not matching ${pattern}`).toEqual([]);
          break;
        }

        case 'imageAlt': {
          await openHome();
          // Accessible name check: an <img> with alt="" has no img role at all.
          const missing = [];
          for (const p of seeded) {
            if ((await main.getByRole('img', { name: p.name }).count()) === 0) missing.push(p.name);
          }
          expect(missing, 'products without an image whose alt text names them').toEqual([]);
          break;
        }

        case 'imageRatio': {
          await openHome();
          const images = main.locator('img');
          await expect(images).toHaveCount(seeded.length);
          await expect
            .poll(() => images.evaluateAll((all) => all.every((i) => i.complete && i.naturalWidth > 0)))
            .toBe(true);
          const offenders = await images.evaluateAll(
            (all, tolerance) =>
              all
                .map((i) => ({
                  src: i.getAttribute('src'),
                  natural: `${i.naturalWidth}x${i.naturalHeight}`,
                  shown: `${i.clientWidth}x${i.clientHeight}`,
                  drift: Math.abs((i.clientWidth / i.clientHeight) / (i.naturalWidth / i.naturalHeight) - 1)
                }))
                .filter((r) => r.drift > tolerance),
            expected.tolerance
          );
          expect(offenders, 'images shown with a different aspect ratio than the original').toEqual([]);
          break;
        }

        case 'searchResults': {
          await openHome();
          await search(input.query);
          await expectNames(expected.names);
          break;
        }

        case 'emptyState': {
          await openHome();
          const response = await search(input.query);
          if (expected.checkSentQuery) {
            const sent = new URL(response.request().url()).searchParams.get('search');
            expect.soft(sent, 'keyword sent to the API unchanged').toBe(input.query);
          }
          // Synchronise once (retrying) on what the page shows after the response,
          // then take one-shot snapshots: a retrying "absence" check could pass on a
          // transient DOM state, and several retrying soft checks can hit the timeout.
          const leak = expected.forbiddenText ? main.getByText(new RegExp(expected.forbiddenText)) : null;
          if (leak) {
            await expect(emptyState.or(leak).first(), 'empty state or an error is shown').toBeVisible();
            expect.soft(await emptyState.isVisible(), 'empty-state message visible').toBe(true);
            expect.soft(await leak.count(), 'database error texts shown to the user').toBe(0);
          } else {
            await expect.soft(emptyState, 'empty-state message').toBeVisible();
          }
          expect.soft(await productNames.count(), 'product cards shown').toBe(0);
          if (expected.h1Count !== undefined) {
            expect.soft(await page.locator('h1').count(), 'number of <h1>').toBe(expected.h1Count);
          }
          break;
        }

        case 'literalKeyword': {
          await openHome();
          await search(input.query);
          await expect.soft(main.getByText(input.query), 'keyword shown as plain text').toBeVisible();
          // One-shot: a retrying toHaveCount(0) would pass as soon as the element disappears.
          expect(await page.locator(expected.probeSelector).count(), 'elements created from the keyword').toBe(0);
          break;
        }

        case 'noScript': {
          await openHome();
          await search(input.query);
          await expect.soft(main.getByText(input.query), 'keyword shown as plain text').toBeVisible();
          const injected = page.locator(expected.probeSelector);
          expect.soft(await injected.count(), 'elements with an event handler created from the keyword').toBe(0);
          // If an element was injected, let its error handler run before reading the flag.
          await injected.evaluateAll((imgs) =>
            Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => i.addEventListener('error', r, { once: true })))))
          );
          const flag = await page.evaluate(() => window.__fr05_xss ?? null);
          expect(flag, 'payload from the keyword was executed').toBeNull();
          break;
        }

        case 'resetSearch': {
          await openHome();
          await search(input.query);
          await expectNames(expected.firstNames);
          await search('');
          await expectNames(seeded.map((p) => p.name));
          break;
        }

        case 'loading': {
          // Hold the matching request until the test releases it.
          let release;
          const gate = new Promise((r) => { release = r; });
          const held = expected.phase === 'initial' ? isProductList : isSearch;
          await page.route((url) => held(url.href), async (route) => {
            await gate;
            await route.continue();
          });

          const requestSent = page.waitForRequest((r) => held(r.url()));
          if (expected.phase === 'initial') {
            await page.goto('/');
          } else {
            await openHome();
            await searchBox.fill(input.query);
            await searchButton.click();
          }
          await requestSent;

          try {
            // Control: the request really is held (no product cards yet on first load).
            if (expected.phase === 'initial') expect(await productNames.count(), 'cards while held').toBe(0);
            await expect(loading, 'loading indicator while the request is pending').toBeVisible();
          } finally {
            release();
          }
          await expectNames(expected.names ?? seeded.map((p) => p.name));
          await expect(loading, 'loading indicator gone after the data arrived').toBeHidden();
          break;
        }

        case 'singleH1': {
          for (const target of expected.pages) {
            if (target.ready === 'products') {
              await openHome();
            } else {
              await page.goto(target.path);
              await expect(page.getByRole('heading', { name: target.ready, exact: true })).toBeVisible();
            }
            // One-shot after the ready signal: a retrying check could catch the home
            // page before "Hiển thị N sản phẩm" renders, and 4 retries risk the timeout.
            expect.soft(await page.locator('h1').count(), `number of <h1> on ${target.path}`).toBe(1);
          }
          break;
        }

        default:
          throw new Error(`Unknown outcome "${expected.outcome}" in ${tc.id}`);
      }
    });
  }
});
