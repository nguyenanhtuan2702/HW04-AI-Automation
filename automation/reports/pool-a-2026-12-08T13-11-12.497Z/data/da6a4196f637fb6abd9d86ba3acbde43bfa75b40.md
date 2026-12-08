# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pool-a.spec.js >> FR-01 Account registration (Pool A) >> A-03 [positive] Newly registered account can sign in with the same credentials
- Location: tests\pool-a.spec.js:28:5

# Error details

```
Error: registration must redirect to /login first

expect(page).toHaveURL(expected) failed

Expected pattern: /\/login$/
Received string:  "http://localhost:5173/register"
Timeout: 7000ms

Call log:
  - registration must redirect to /login first with timeout 7000ms
    17 × locator resolved to <html lang="en">…</html>
       - unexpected value "http://localhost:5173/register"

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Đăng nhập":
      - /url: /login
    - link "Đăng ký":
      - /url: /register
- main:
  - heading "Đăng Ký Tài Khoản" [level=2]
  - text: Mật khẩu quá yếu! Phải dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và KÝ TỰ ĐẶC BIỆT. Họ Tên
  - textbox: Le Van C
  - text: Email
  - textbox: fr01.login.chromium-mxepwwez-fcfc98@example.com
  - text: Mật khẩu
  - textbox: Login@2026
  - paragraph: "Yêu cầu: Tối thiểu 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt."
  - button "Đăng Ký"
  - text: Đã có tài khoản?
  - link "Đăng nhập":
    - /url: /login
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1  | // FR-01 Account registration (Pool A) — data-driven Playwright tests.
  2  | // Test data: ../test-data/pool-a.json (no inline test data in this file).
  3  | // Assertion patterns used:
  4  | //   1. Navigation/URL assertions        expect(page).toHaveURL(...)
  5  | //   2. Visibility + text assertions     expect(locator).toBeVisible() / toContainText(regex)
  6  | //   3. Element-count assertions         expect(locator).toHaveCount(n)
  7  | //   4. DOM-property assertions          expect(locator).toHaveJSProperty('validationMessage', ...)
  8  | //   5. Value assertions on captured data expect(registerCalls).toBe(0)
  9  | 
  10 | import { test, expect } from '@playwright/test';
  11 | import { loadTestData } from '../utils/load-test-data.js';
  12 | import { uniqueSuffix, fillPlaceholders } from '../utils/unique.js';
  13 | import { RegisterPage } from '../pages/RegisterPage.js';
  14 | import { LoginPage } from '../pages/LoginPage.js';
  15 | 
  16 | const cases = await loadTestData('pool-a.json');
  17 | 
  18 | /** Resolve {uid} placeholders so each browser project uses its own emails. */
  19 | function resolveInput(input, projectName) {
  20 |   const uid = uniqueSuffix(projectName);
  21 |   return Object.fromEntries(
  22 |     Object.entries(input).map(([key, value]) => [key, fillPlaceholders(value, uid)])
  23 |   );
  24 | }
  25 | 
  26 | test.describe('FR-01 Account registration (Pool A)', () => {
  27 |   for (const tc of cases) {
  28 |     test(`${tc.id} [${tc.type}] ${tc.title}`, async ({ page }, testInfo) => {
  29 |       testInfo.annotations.push(
  30 |         { type: 'spec', description: tc.specRef },
  31 |         { type: 'technique', description: tc.technique }
  32 |       );
  33 | 
  34 |       const input = resolveInput(tc.input, testInfo.project.name);
  35 |       const register = new RegisterPage(page);
  36 | 
  37 |       let registerCalls = 0;
  38 |       page.on('request', (req) => {
  39 |         if (req.method() === 'POST' && req.url().endsWith('/api/register')) registerCalls += 1;
  40 |       });
  41 | 
  42 |       await register.open();
  43 | 
  44 |       switch (tc.expected.outcome) {
  45 |         case 'redirect-login': {
  46 |           await register.fill(input);
  47 |           await register.submit();
  48 |           await expect(page, 'valid data must redirect to /login').toHaveURL(/\/login$/);
  49 |           await expect(register.errorAlert).toHaveCount(0);
  50 |           break;
  51 |         }
  52 | 
  53 |         case 'register-then-login': {
  54 |           await register.fill(input);
  55 |           await register.submit();
> 56 |           await expect(page, 'registration must redirect to /login first').toHaveURL(/\/login$/);
     |                                                                            ^ Error: registration must redirect to /login first
  57 | 
  58 |           const login = new LoginPage(page);
  59 |           await login.signIn(input.email, input.password);
  60 |           await expect(page).toHaveURL(/\/$/);
  61 |           await expect(page.getByRole('banner')).toContainText(tc.expected.greeting);
  62 |           break;
  63 |         }
  64 | 
  65 |         case 'rejected': {
  66 |           await register.fill(input);
  67 |           await register.submit();
  68 |           await expect(register.errorAlert).toBeVisible();
  69 |           await expect(register.errorAlert).toContainText(new RegExp(tc.expected.errorPattern, 'i'));
  70 |           await expect(page).toHaveURL(/\/register$/);
  71 |           break;
  72 |         }
  73 | 
  74 |         case 'blocked-required': {
  75 |           await register.fill(input);
  76 |           await register.submit();
  77 |           const target = register.field(tc.expected.field);
  78 |           // The browser's native required-field check must block submission.
  79 |           await expect(target).not.toHaveJSProperty('validationMessage', '');
  80 |           expect(await target.evaluate((el) => el.validity.valueMissing)).toBe(true);
  81 |           expect(registerCalls, 'no /api/register request may be sent').toBe(0);
  82 |           await expect(page).toHaveURL(/\/register$/);
  83 |           break;
  84 |         }
  85 | 
  86 |         case 'confirm-field-present': {
  87 |           await expect(register.form.locator('input[type="password"]')).toHaveCount(2);
  88 |           await expect(register.form.locator('label', { hasText: tc.expected.label })).toBeVisible();
  89 |           break;
  90 |         }
  91 | 
  92 |         default:
  93 |           throw new Error(`Unknown expected outcome "${tc.expected.outcome}" in ${tc.id}`);
  94 |       }
  95 |     });
  96 |   }
  97 | });
  98 | 
```