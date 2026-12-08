# Feature Selection — HW04-AI

The assignment requires the same three web features selected in HW02 (one each from Pools A, B and C).

| Required pool | Feature ID | Feature name from the SUT spec | Was this selected in HW02? | HW02 evidence / explanation |
|---|---|---|---|---|
| Pool A | FR-01 | Account registration (Đăng ký tài khoản) | Yes — confirmed by the student | Same selection as HW02 |
| Pool B | FR-09 | Discount coupons (Mã giảm giá) | Yes — confirmed by the student | Same selection as HW02 |
| Pool C | FR-17 | Coupon management CRUD (Quản lý mã giảm giá) | Yes — confirmed by the student | Same selection as HW02 |

Workspace mapping: Pool A → `tests/pool-a.spec.js` + `test-data/pool-a.json`, Pool B → `pool-b.*`, Pool C → `pool-c.*`.

## Repositories

| Purpose | Repository |
|---|---|
| Automation code, test data, HTML reports, commit history | https://github.com/nguyenanhtuan2702/HW04-AI-Automation |
| Bug reports (GitHub Issues with screenshots) | https://github.com/nguyenanhtuan2702/eshop-sut (group repository) |
| SUT source under test | https://github.com/ttbhanh/eshop-sut (commit `85af3ba`) |

The group repository is a fork of the SUT; compared with upstream it only adds `backend/node_modules` and a one-line mobile change, so the web code under test is identical.

## SUT analysis for the selected features (read from source, 2026-12-08)

These are observations from reading the code. They are **candidate defects to verify with tests**, not confirmed bugs.

### FR-01 — Registration (`frontend-web/src/pages/Register.jsx`, `POST /api/register`)

Spec: name, email, password required; valid and unique email; strong password (≥ 8, upper, lower, digit, special from `@$!%*?&`); **confirm-password field**; redirect to `/login` on success.

| # | Observation in code | Spec rule affected |
|---|---|---|
| A1 | No "Xác nhận mật khẩu" (confirm password) field in the form | Confirm-password field required |
| A2 | Password regex requires a **whitespace** and only allows `[A-Za-z\d\s]` — a valid password like `Password1!` is rejected, `Password 1` is accepted | Strong-password rule |
| A3 | Email input is `type="text"`; no format check in UI or backend | Email format |
| A4 | `users.email` column has no UNIQUE constraint and the backend does not check duplicates | Unique email |
| A5 | Backend performs no validation at all (password, email, name) | Server-side enforcement |

UI locators: labels "Họ Tên", "Email", "Mật khẩu" (labels are not linked to inputs with `for`), submit button "Đăng Ký", error box `.bg-red-100`.

### FR-09 — Discount coupons (`frontend-web/src/pages/Checkout.jsx`, `POST /api/apply-coupon`)

Spec: 5 conditions (C1 exists & active, C2 not expired, C3 total **≥** min, C4 logged in, C5 uses < max_uses_per_user); percent: `total × value / 100`; fixed: `value`.

| # | Observation in code | Spec rule affected |
|---|---|---|
| B1 | Percent formula is `total × (1 − value)` → negative / wrong discount | Percent formula |
| B2 | Threshold uses `total > min` instead of `>=` → boundary value fails | C3 |
| B3 | Endpoint has no authentication; guest (no token) gets a discount | C4 |
| B4 | Code is upper-cased in UI (`toUpperCase`) — lower-case input works (expected, to confirm) | — |
| B5 | Checkout total is an **editable number input** — useful for boundary tests (e.g. exactly 300,000) | Test technique |

Test-design notes: the cart lives only in React state (`CartContext`), so a full page reload empties it — navigate with in-app links after adding a product. Usage (C5) is recorded only after "Xác Nhận Thanh Toán". Seeded coupons: `SAVE10`, `BIGBUY`, `VIP100` (2 uses), `EXPIRED`.

### FR-17 — Coupon CRUD (admin, `frontend-admin/src/App.jsx` tab "Mã giảm giá", `POST/DELETE /api/admin/coupons`)

Spec: Add / View / Delete; `code` unique, `type` percent/fixed, `discount_value` > 0, `expired_at` required, `min_order_amount` ≥ 0, `max_uses_per_user` ≥ 1.

| # | Observation in code | Spec rule affected |
|---|---|---|
| C1 | Backend has no validation: negative/zero `discount_value`, negative `min_order_amount`, `max_uses_per_user` 0 are stored (UI `min="1"` only guards max uses) | Field rules |
| C2 | Duplicate code is rejected only by the DB UNIQUE constraint → raw SQLite error in an `alert()` | Unique code, error message |
| C3 | Admin endpoints only check a valid token, **not** the admin role | Access control (shared with FR-12) |
| C4 | Delete has no confirmation dialog | Usability (to discuss, spec silent) |
| C5 | Percent value > 100 is accepted | Reasonable boundary |

UI notes: login form uses placeholders "Email"/"Password" and button "Login"; errors surface as `window.alert` → handle with `page.on('dialog')`.

## Test-environment notes

- Credentials (seed data in `backend/database.js`): admin `admin@eshop.com` / `Admin123!`, user `test@eshop.com` / `Test1234!`.
- `backend/database.js` drops and re-seeds every table **each time the backend starts**, so restarting `node server.js` is the data reset.
- Parallel browser runs share one database: generate unique emails/coupon codes per browser project and run time.
