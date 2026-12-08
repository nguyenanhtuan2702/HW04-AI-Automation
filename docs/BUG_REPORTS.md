# Bug Reports

Record only genuine SUT defects reproduced during testing. A test-script failure, environment setup problem or flaky test is not automatically a product bug.

**Where to file issues:** the group repository https://github.com/nguyenanhtuan2702/eshop-sut/issues (not the HW04-AI-Automation repo). Attach a screenshot to every issue and link it here.

Candidate defects found while reading the source are listed in `FEATURE_SELECTION.md`; only add an entry here after a test run reproduces it.

## FR-01 Account registration — reproduced 2026-12-08

All five failed identically on Chromium, Firefox and WebKit. Issues are **not filed yet**: each will be posted on the group repository after the student reviews it.

### BUG-FR01-01 — Registration rejects valid strong passwords that contain an allowed special character

- **Issue ID / GitHub URL:** Not filed yet (target: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Feature / requirement:** FR-01 Account registration
- **Environment:** Windows 11 Home 10.0.26300; Chromium, Firefox and WebKit bundled with Playwright 1.65.2; EShop commit `85af3ba`; run 2026-12-08T13:11Z
- **Preconditions:** SUT freshly started (seed data), user not signed in
- **Steps to reproduce:** On /register enter name `Nguyen Van A`, a new email, password `Valid@123` and click **Đăng Ký**.
- **Expected result:** Account is created and the user is redirected to /login (password meets every FR-01 rule).
- **Actual result:** Error "Mật khẩu quá yếu!…" and no account. The client regex `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\s)[A-Za-z\d\s]{8,}$/` requires a whitespace and forbids `@$!%*?&`, so no spec-compliant password can register.
- **Severity / priority:** High
- **Reproducibility:** 3/3 browsers, every run
- **Screenshot attachment:** `docs/evidence/fr01/A-01-valid-password-rejected-chromium.png`
- **Related automated test:** A-01, A-02, A-03 in `automation/tests/pool-a.spec.js`

### BUG-FR01-02 — Password with a space and no special character is accepted

- **Issue ID / GitHub URL:** Not filed yet (target: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Feature / requirement:** FR-01 Account registration
- **Environment:** Windows 11 Home 10.0.26300; Chromium, Firefox and WebKit bundled with Playwright 1.65.2; EShop commit `85af3ba`; run 2026-12-08T13:11Z
- **Preconditions:** SUT freshly started (seed data), user not signed in
- **Steps to reproduce:** On /register enter a new email and password `Valid 123`, click **Đăng Ký**.
- **Expected result:** Rejected: a space is not one of the allowed special characters `@$!%*?&`.
- **Actual result:** Account is created and the user is redirected to /login.
- **Severity / priority:** Medium
- **Reproducibility:** 3/3 browsers, every run
- **Screenshot attachment:** `docs/evidence/fr01/A-09-space-password-accepted-chromium.png`
- **Related automated test:** A-09 in `automation/tests/pool-a.spec.js`

### BUG-FR01-03 — Registration form has no confirm-password field

- **Issue ID / GitHub URL:** Not filed yet (target: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Feature / requirement:** FR-01 Account registration
- **Environment:** Windows 11 Home 10.0.26300; Chromium, Firefox and WebKit bundled with Playwright 1.65.2; EShop commit `85af3ba`; run 2026-12-08T13:11Z
- **Preconditions:** SUT freshly started (seed data), user not signed in
- **Steps to reproduce:** Open /register.
- **Expected result:** A "Xác nhận mật khẩu" field is shown and mismatched passwords are rejected.
- **Actual result:** Only one password input exists; the mismatch rule cannot be applied.
- **Severity / priority:** Medium
- **Reproducibility:** 3/3 browsers, every run
- **Screenshot attachment:** `docs/evidence/fr01/A-11-no-confirm-field-chromium.png`
- **Related automated test:** A-11 in `automation/tests/pool-a.spec.js`

### BUG-FR01-04 — Email without '@' is accepted at registration

- **Issue ID / GitHub URL:** Not filed yet (target: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Feature / requirement:** FR-01 Account registration
- **Environment:** Windows 11 Home 10.0.26300; Chromium, Firefox and WebKit bundled with Playwright 1.65.2; EShop commit `85af3ba`; run 2026-12-08T13:11Z
- **Preconditions:** SUT freshly started (seed data), user not signed in
- **Steps to reproduce:** On /register enter email `fr01.invalid.example.com`, password `Valid 123` (passes the current UI check), click **Đăng Ký**.
- **Expected result:** Rejected with an email-format error; no account stored.
- **Actual result:** Redirected to /login; the account is stored with the invalid email (confirmed with `GET /api/admin/users`). Input is `type="text"` and the backend does no validation.
- **Severity / priority:** High
- **Reproducibility:** 3/3 browsers, every run
- **Screenshot attachment:** `docs/evidence/fr01/A-14-invalid-email-accepted-chromium.png`
- **Related automated test:** A-14 (A-12 is masked by BUG-FR01-01) in `automation/tests/pool-a.spec.js`

### BUG-FR01-05 — Duplicate email can be registered again

- **Issue ID / GitHub URL:** Not filed yet (target: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Feature / requirement:** FR-01 Account registration
- **Environment:** Windows 11 Home 10.0.26300; Chromium, Firefox and WebKit bundled with Playwright 1.65.2; EShop commit `85af3ba`; run 2026-12-08T13:11Z
- **Preconditions:** SUT freshly started (seed data), user not signed in
- **Steps to reproduce:** On /register enter the existing email `test@eshop.com`, password `Valid 123`, click **Đăng Ký**.
- **Expected result:** Rejected with "email already exists"; no new row.
- **Actual result:** Redirected to /login; after the run `GET /api/admin/users` returned 5 rows for `test@eshop.com`. `users.email` has no UNIQUE constraint and the API does not check.
- **Severity / priority:** High
- **Reproducibility:** 3/3 browsers, every run
- **Screenshot attachment:** `docs/evidence/fr01/A-15-duplicate-email-accepted-chromium.png`
- **Related automated test:** A-15 (A-13 is masked by BUG-FR01-01) in `automation/tests/pool-a.spec.js`

## Bug template — duplicate per confirmed defect

- **Issue ID / GitHub URL:** TODO
- **Title:** TODO
- **Feature / requirement:** TODO
- **Environment:** OS, browser + version, app version/commit, date/time
- **Preconditions:** TODO
- **Steps to reproduce:**
  1. TODO
  2. TODO
- **Expected result:** TODO
- **Actual result:** TODO
- **Severity / priority:** TODO
- **Reproducibility:** TODO
- **Screenshot attachment:** TODO
- **Related automated test:** TODO
