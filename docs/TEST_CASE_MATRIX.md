# Test Case Matrix — minimum 36 cases

Create at least 12 cases for each selected feature. Include positive, negative and edge/boundary cases. The assignment does not prescribe an exact split.

## Pool A — selected feature: FR-01 Account registration

Run 2026-12-08T13:11Z on Chromium, Firefox and WebKit (report `automation/reports/pool-a-2026-12-08T13-11-12.497Z`): 45 executions, 18 passed, 27 failed. "×3" = same result on all three browsers.

| Test ID | Scenario | Type (positive / negative / edge) | Preconditions | Test data key (JSON/CSV) | Expected result | Automated? | Browser result / evidence |
|---|---|---|---|---|---|---|---|
| A-01 | Valid name, unique email and strong password registers and redirects to Login | positive | On /register, not signed in | `pool-a.json#A-01` | Account created, redirected to /login | Yes | Fail ×3 — BUG-FR01-01 |
| A-02 | Password of exactly 8 characters using '$' is accepted (lower length boundary) | edge | On /register, not signed in | `pool-a.json#A-02` | Account created, redirected to /login | Yes | Fail ×3 — BUG-FR01-01 |
| A-03 | Newly registered account can sign in with the same credentials | positive | On /register, not signed in | `pool-a.json#A-03` | Register succeeds, then sign-in shows "Chào, Le Van C" | Yes | Fail ×3 — BUG-FR01-01 (blocked at register step) |
| A-04 | Password of 7 characters is rejected (below length boundary) | negative | On /register, not signed in | `pool-a.json#A-04` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|tối thiểu)/ | Yes | Pass ×3 |
| A-05 | Password without an uppercase letter is rejected | negative | On /register, not signed in | `pool-a.json#A-05` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|chữ hoa)/ | Yes | Pass ×3 |
| A-06 | Password without a lowercase letter is rejected | negative | On /register, not signed in | `pool-a.json#A-06` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|chữ thường)/ | Yes | Pass ×3 |
| A-07 | Password without a digit is rejected | negative | On /register, not signed in | `pool-a.json#A-07` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|số)/ | Yes | Pass ×3 |
| A-08 | Password without a special character is rejected | negative | On /register, not signed in | `pool-a.json#A-08` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|đặc biệt)/ | Yes | Pass ×3 |
| A-09 | Password containing a space but no allowed special character is rejected | edge | On /register, not signed in | `pool-a.json#A-09` | Stays on /register, error matching /mật khẩu.*(yếu|không hợp lệ|đặc biệt)/ | Yes | Fail ×3 — BUG-FR01-02 |
| A-10 | Empty full name is blocked by the required-field check | negative | On /register, not signed in | `pool-a.json#A-10` | Browser required-field check blocks submit; no /api/register call | Yes | Pass ×3 |
| A-11 | Confirm-password field is present on the registration form | positive | On /register, not signed in | `pool-a.json#A-11` | Field "Xác nhận mật khẩu" is visible | Yes | Fail ×3 — BUG-FR01-03 |
| A-12 | Email without '@' is rejected with an email error | negative | On /register, not signed in | `pool-a.json#A-12` | Stays on /register, error matching /email/ | Yes | Fail ×3 — rejected for the wrong reason (password error masks email check, see A-14) |
| A-13 | Already-registered email is rejected with an email error | negative | Seed user test@eshop.com exists | `pool-a.json#A-13` | Stays on /register, error matching /email/ | Yes | Fail ×3 — rejected for the wrong reason (password error masks uniqueness check, see A-15) |
| A-14 | Invalid email is rejected even when the password passes the current UI check | edge | On /register, not signed in | `pool-a.json#A-14` | Stays on /register, error matching /email/ | Yes | Fail ×3 — BUG-FR01-04 |
| A-15 | Duplicate email is rejected even when the password passes the current UI check | edge | Seed user test@eshop.com exists | `pool-a.json#A-15` | Stays on /register, error matching /email/ | Yes | Fail ×3 — BUG-FR01-05 |

## Pool B — selected feature: FR-09 Discount coupons

| Test ID | Scenario | Type (positive / negative / edge) | Preconditions | Test data key (JSON/CSV) | Expected result | Automated? | Browser result / evidence |
|---|---|---|---|---|---|---|---|
| B-01 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-02 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-03 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-04 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-05 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-06 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-07 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-08 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-09 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-10 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-11 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| B-12 | TODO | TODO | TODO | TODO | TODO | No | Not run |

## Pool C — selected feature: FR-17 Coupon management (CRUD)

| Test ID | Scenario | Type (positive / negative / edge) | Preconditions | Test data key (JSON/CSV) | Expected result | Automated? | Browser result / evidence |
|---|---|---|---|---|---|---|---|
| C-01 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-02 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-03 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-04 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-05 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-06 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-07 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-08 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-09 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-10 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-11 | TODO | TODO | TODO | TODO | TODO | No | Not run |
| C-12 | TODO | TODO | TODO | TODO | TODO | No | Not run |
