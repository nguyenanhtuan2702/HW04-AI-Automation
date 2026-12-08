# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pool-c.spec.js >> FR-17 Coupon management CRUD (Pool C) >> C-15 [negative] API rejects a coupon type other than percent/fixed
- Location: tests\pool-c.spec.js:46:5

# Error details

```
Error: API answered HTTP 200 {"message":"Coupon created","id":18}

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 400
Received:    200
```

```
Error: coupon must not be stored, found {"id":18,"code":"FR17BADTYPECHROMIUM-MXEUZRAB-B08AF9","type":"bogus","discount_value":5000,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}

expect(received).toBeUndefined()

Received: {"code": "FR17BADTYPECHROMIUM-MXEUZRAB-B08AF9", "discount_value": 5000, "expired_at": "2099-12-31", "id": 18, "is_active": 1, "max_uses_per_user": 1, "min_order_amount": 0, "type": "bogus"}
```

# Test source

```ts
  1   | // FR-17 Coupon management CRUD (Pool C, admin) — data-driven Playwright tests.
  2   | // Test data: ../test-data/pool-c.json (no inline test data in this file).
  3   | // Admin credentials come from .env and are used only through Node fetch,
  4   | // outside the browser and the request fixture, so they never enter a trace.
  5   | // Assertion patterns used:
  6   | //   1. Row cell texts               expect(row.getByRole('cell')).toHaveText([...])
  7   | //   2. Visibility / count           expect(row).toBeVisible() / toHaveCount(n)
  8   | //   3. HTTP status                  expect(response.status()).toBeGreaterThanOrEqual(400)
  9   | //   4. Persisted object             expect(stored).toMatchObject({...}) / toBeUndefined()
  10  | //   5. Form validity (DOM property) expect(input).not.toHaveJSProperty('validationMessage', '')
  11  | //   6. Captured dialogs / requests  expect.poll(() => dialogs.length), expect(createCalls).toBe(0)
  12  | 
  13  | import { test, expect } from '@playwright/test';
  14  | import { readFile } from 'node:fs/promises';
  15  | import { loadTestData } from '../utils/load-test-data.js';
  16  | import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
  17  | import { AdminCouponPage } from '../pages/AdminCouponPage.js';
  18  | import { adminLogin, apiLogin, registerUser, createCoupon as createCouponViaApi, deleteCoupon, listCoupons } from '../utils/api.js';
  19  | 
  20  | const cases = await loadTestData('pool-c.json');
  21  | const { nonAdminUser } = JSON.parse(
  22  |   await readFile(new URL('../test-data/pool-c.json', import.meta.url), 'utf8')
  23  | );
  24  | const CREATE_PATH = '/api/admin/coupons';
  25  | 
  26  | /** Resolve {uid}; the admin form upper-cases codes, so the API data does too. */
  27  | function resolveInput(input, projectName) {
  28  |   const uid = uniqueSuffix(projectName);
  29  |   const resolved = { ...input };
  30  |   if (typeof resolved.code === 'string') resolved.code = fillPlaceholders(resolved.code, uid).toUpperCase();
  31  |   return resolved;
  32  | }
  33  | 
  34  | let adminToken;
  35  | 
  36  | test.beforeAll(async () => {
  37  |   adminToken = await adminLogin();
  38  | });
  39  | 
  40  | test.describe('FR-17 Coupon management CRUD (Pool C)', () => {
  41  |   // The list formats amounts with toLocaleString(); pin the locale so the
  42  |   // expected "200,000 ₫" text is the same in every browser.
  43  |   test.use({ locale: 'en-US' });
  44  | 
  45  |   for (const tc of cases) {
  46  |     test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
  47  |       testInfo.annotations.push(
  48  |         { type: 'spec', description: tc.specRef },
  49  |         { type: 'technique', description: tc.technique }
  50  |       );
  51  |       const input = resolveInput(tc.input, testInfo.project.name);
  52  |       const { expected } = tc;
  53  |       const findStored = async () => (await listCoupons(adminToken)).find((c) => c.code === input.code);
  54  | 
  55  |       // ---------------- API-level cases ----------------
  56  |       if (tc.via === 'api' || tc.via === 'api-as-user') {
  57  |         let token = adminToken;
  58  |         if (tc.via === 'api-as-user') {
  59  |           const uid = uniqueSuffix(testInfo.project.name);
  60  |           const user = { ...nonAdminUser, email: fillPlaceholders(nonAdminUser.email, uid) };
  61  |           await registerUser(user);
  62  |           token = await apiLogin(user.email, user.password);
  63  |         }
  64  | 
  65  |         if (expected.outcome === 'api-delete-forbidden') {
  66  |           // The admin creates the coupon; the non-admin token then tries to delete it.
  67  |           const created = await createCouponViaApi(adminToken, input);
  68  |           expect(created.ok, 'setup: admin creates the coupon').toBeTruthy();
  69  |           const { id } = await created.json();
  70  |           const res = await deleteCoupon(token, id);
  71  |           const body = await res.text();
  72  |           expect.soft(expected.statusOneOf, `DELETE answered HTTP ${res.status} ${body}`).toContain(res.status);
  73  |           expect(await findStored(), 'coupon must still exist after the refused delete').toMatchObject({ id, code: input.code });
  74  |           return;
  75  |         }
  76  | 
  77  |         const res = await createCouponViaApi(token, input);
  78  |         const body = await res.text();
  79  |         const stored = await findStored();
  80  |         if (expected.outcome === 'api-forbidden') {
  81  |           expect.soft(expected.statusOneOf, `API answered HTTP ${res.status} ${body}`).toContain(res.status);
  82  |         } else {
  83  |           expect.soft(res.status, `API answered HTTP ${res.status} ${body}`).toBeGreaterThanOrEqual(400);
  84  |         }
> 85  |         expect(stored, `coupon must not be stored, found ${JSON.stringify(stored)}`).toBeUndefined();
      |                                                                                      ^ Error: coupon must not be stored, found {"id":18,"code":"FR17BADTYPECHROMIUM-MXEUZRAB-B08AF9","type":"bogus","discount_value":5000,"min_order_amount":0,"expired_at":"2099-12-31","is_active":1,"max_uses_per_user":1}
  86  |         return;
  87  |       }
  88  | 
  89  |       // ---------------- Admin UI cases ----------------
  90  |       if (expected.outcome === 'deleted') {
  91  |         const res = await createCouponViaApi(adminToken, input);
  92  |         expect(res.ok, 'setup: create the coupon to delete').toBeTruthy();
  93  |       }
  94  | 
  95  |       const admin = new AdminCouponPage(page);
  96  |       const dialogs = [];
  97  |       page.on('dialog', async (dialog) => {
  98  |         dialogs.push(dialog.message());
  99  |         await dialog.accept();
  100 |       });
  101 |       let createCalls = 0;
  102 |       page.on('request', (req) => {
  103 |         if (req.method() === 'POST' && req.url().endsWith(CREATE_PATH)) createCalls += 1;
  104 |       });
  105 |       await admin.open(adminToken);
  106 | 
  107 |       const submitAndWaitForApi = async () => {
  108 |         const responsePromise = page.waitForResponse(
  109 |           (r) => r.url().endsWith(CREATE_PATH) && r.request().method() === 'POST'
  110 |         );
  111 |         await admin.submitButton.click();
  112 |         return responsePromise;
  113 |       };
  114 | 
  115 |       switch (expected.outcome) {
  116 |         case 'created': {
  117 |           await admin.fillForm(input);
  118 |           const res = await submitAndWaitForApi();
  119 |           expect(res.ok(), `create API answered HTTP ${res.status()}`).toBeTruthy();
  120 |           const row = admin.rowFor(input.code);
  121 |           await expect(row).toBeVisible();
  122 |           await expect(row.getByRole('cell')).toHaveText([input.code, ...expected.row, 'Xóa']);
  123 |           break;
  124 |         }
  125 | 
  126 |         case 'stored': {
  127 |           await admin.fillForm(input);
  128 |           const res = await submitAndWaitForApi();
  129 |           expect(res.ok()).toBeTruthy();
  130 |           await expect(admin.rowFor(input.code)).toBeVisible();
  131 |           expect(await findStored()).toMatchObject({ code: input.code, ...expected.stored });
  132 |           break;
  133 |         }
  134 | 
  135 |         case 'list-shows': {
  136 |           for (const code of expected.codes) {
  137 |             await expect(admin.rowFor(code), `seeded coupon ${code} listed`).toBeVisible();
  138 |           }
  139 |           await expect(admin.rowFor(expected.expiredCode)).toContainText(expected.expiredLabel);
  140 |           await expect(admin.rowFor('SAVE10')).not.toContainText(expected.expiredLabel);
  141 |           break;
  142 |         }
  143 | 
  144 |         case 'deleted': {
  145 |           const row = admin.rowFor(input.code);
  146 |           await expect(row).toBeVisible();
  147 |           await row.getByRole('button', { name: 'Xóa' }).click();
  148 |           await expect(row).toHaveCount(0);
  149 |           expect(await findStored(), 'coupon must be gone from the API').toBeUndefined();
  150 |           break;
  151 |         }
  152 | 
  153 |         case 'rejected': {
  154 |           await admin.fillForm(input);
  155 |           const res = await submitAndWaitForApi();
  156 |           expect(res.status(), `create API answered HTTP ${res.status()} (value was accepted)`).toBeGreaterThanOrEqual(400);
  157 |           await expect.poll(() => dialogs.length, { message: 'an error message must be shown' }).toBeGreaterThan(0);
  158 |           await expect(admin.rowFor(input.code)).toHaveCount(expected.rowCountForCode);
  159 |           break;
  160 |         }
  161 | 
  162 |         case 'blocked-by-form': {
  163 |           await admin.fillForm(input);
  164 |           await admin.submitButton.click();
  165 |           const field = admin.fieldInput(expected.field);
  166 |           await expect(field).not.toHaveJSProperty('validationMessage', '');
  167 |           expect(await field.evaluate((el) => el.validity.valid)).toBe(false);
  168 |           expect(createCalls, 'no create request may be sent').toBe(0);
  169 |           if (input.code) await expect(admin.rowFor(input.code)).toHaveCount(0);
  170 |           break;
  171 |         }
  172 | 
  173 |         default:
  174 |           throw new Error(`Unknown expected outcome "${expected.outcome}" in ${tc.id}`);
  175 |       }
  176 |     });
  177 |   }
  178 | });
  179 | 
```