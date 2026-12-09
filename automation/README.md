# Project Playwright Automation

## Cài đặt

```powershell
Copy-Item .env.example .env
npm install
npx playwright install chromium firefox webkit
```

Mở `.env` và điền URL cục bộ cùng thông tin tài khoản test đã kiểm tra. **Không** commit `.env`.

## Chạy test

Khởi động EShop trước (xem `../eshop-sut/README.md` sau khi chạy `../scripts/clone-sut.ps1`), sau đó:

```powershell
npm run test:pool-a
npm run test:pool-b
npm run test:pool-c
```

Mỗi lệnh chọn đúng file spec của chức năng và chạy trên cả 3 project trình duyệt. `pool-c` mặc định trỏ tới web admin (cổng 5174); `pool-a` và `pool-b` trỏ tới web người dùng (cổng 5173). Mỗi lần chạy tạo một thư mục báo cáo HTML có gắn thời gian.

## Cấu trúc

| Thư mục / file | Vai trò |
|---|---|
| `tests/pool-*.spec.js` | Script test của từng chức năng (FR-01, FR-09, FR-17) |
| `test-data/pool-*.json` | Dữ liệu test tách riêng, không viết cứng trong script |
| `pages/` | Page object (ví dụ `RegisterPage`, `LoginPage`, `AdminCouponPage`) |
| `utils/` | Hàm đọc dữ liệu test, tạo email/mã duy nhất cho mỗi trình duyệt, gọi API để chuẩn bị dữ liệu (`api.js`) |
| `scripts/run-pool.mjs` | Chạy một chức năng trên 3 trình duyệt và đặt thư mục báo cáo |
| `reports/` | Báo cáo HTML thực tế của các lần chạy |

## Trạng thái hiện tại

- FR-01 (`pool-a`): 19 test case, đã chạy trên Chromium, Firefox, WebKit.
- FR-09 (`pool-b`): 21 test case, đã chạy trên Chromium, Firefox, WebKit.
- FR-17 (`pool-c`): 19 test case, đã chạy trên Chromium, Firefox, WebKit. Cần `ADMIN_EMAIL` / `ADMIN_PASSWORD` trong `.env`.
