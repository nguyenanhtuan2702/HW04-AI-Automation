# Lựa chọn chức năng — HW04-AI

Đề bài yêu cầu dùng lại đúng 3 chức năng web đã chọn ở HW02 (mỗi Pool A, B, C một chức năng).

| Pool | Mã chức năng | Tên chức năng theo đặc tả SUT | Đã chọn ở HW02? | Ghi chú |
|---|---|---|---|---|
| Pool A | FR-01 | Đăng ký tài khoản | Có — sinh viên xác nhận | Giống lựa chọn HW02 |
| Pool B | FR-09 | Mã giảm giá (Coupon) | Có — sinh viên xác nhận | Giống lựa chọn HW02 |
| Pool C | FR-17 | Quản lý mã giảm giá (CRUD) | Có — sinh viên xác nhận | Giống lựa chọn HW02 |

Ánh xạ trong workspace: Pool A → `tests/pool-a.spec.js` + `test-data/pool-a.json`, Pool B → `pool-b.*`, Pool C → `pool-c.*`.

## Các repo liên quan

| Mục đích | Repo |
|---|---|
| Code automation, dữ liệu test, báo cáo HTML, lịch sử commit | https://github.com/nguyenanhtuan2702/HW04-AI-Automation |
| Báo cáo bug (GitHub Issues kèm ảnh chụp) | https://github.com/nguyenanhtuan2702/eshop-sut (repo nhóm) |
| Mã nguồn SUT được kiểm thử | https://github.com/ttbhanh/eshop-sut (commit `85af3ba`) |

Repo nhóm là bản fork của SUT; so với bản gốc chỉ thêm `backend/node_modules` và sửa một dòng bên mobile, nên phần web được kiểm thử giống hệt nhau.

## Phân tích SUT cho các chức năng đã chọn (đọc mã nguồn ngày 2026-12-08)

Đây là những điểm quan sát được khi đọc code. Chúng là **nghi vấn lỗi cần kiểm chứng bằng test**, chưa phải bug đã xác nhận. Kết quả kiểm chứng của FR-01 nằm trong `BUG_REPORTS.md`.

### FR-01 — Đăng ký (`frontend-web/src/pages/Register.jsx`, `POST /api/register`)

Đặc tả: bắt buộc Họ Tên, Email, Mật khẩu; email đúng định dạng và không trùng; mật khẩu mạnh (≥ 8 ký tự, có chữ hoa, chữ thường, chữ số và ký tự đặc biệt trong `@$!%*?&`); có ô **Xác nhận mật khẩu**; đăng ký xong chuyển tới `/login`.

| # | Quan sát trong code | Quy tắc đặc tả bị ảnh hưởng |
|---|---|---|
| A1 | Form không có ô "Xác nhận mật khẩu" | Bắt buộc có ô xác nhận mật khẩu |
| A2 | Regex mật khẩu bắt buộc có **dấu cách** và chỉ cho phép `[A-Za-z\d\s]` — mật khẩu hợp lệ như `Password1!` bị từ chối, còn `Password 1` lại được chấp nhận | Quy tắc mật khẩu mạnh |
| A3 | Ô email là `type="text"`; cả giao diện lẫn backend đều không kiểm tra định dạng | Định dạng email |
| A4 | Cột `users.email` không có ràng buộc UNIQUE và backend không kiểm tra trùng | Email duy nhất |
| A5 | Backend không kiểm tra bất kỳ trường nào (mật khẩu, email, họ tên) | Kiểm tra phía server |

Locator trên giao diện: nhãn "Họ Tên", "Email", "Mật khẩu" (nhãn không gắn `for` với input), nút "Đăng Ký", hộp lỗi `.bg-red-100`.

### FR-09 — Mã giảm giá (`frontend-web/src/pages/Checkout.jsx`, `POST /api/apply-coupon`)

Đặc tả: 5 điều kiện (C1 mã tồn tại và đang hoạt động, C2 còn hạn, C3 tổng đơn **≥** mức tối thiểu, C4 đã đăng nhập, C5 số lần đã dùng < `max_uses_per_user`); loại `percent`: `total × value / 100`; loại `fixed`: `value`.

| # | Quan sát trong code | Quy tắc đặc tả bị ảnh hưởng |
|---|---|---|
| B1 | Công thức phần trăm là `total × (1 − value)` → số tiền giảm âm hoặc sai | Công thức giảm theo % |
| B2 | Điều kiện ngưỡng dùng `total > min` thay vì `>=` → giá trị biên bị từ chối | C3 |
| B3 | API không yêu cầu đăng nhập; khách (không có token) vẫn được giảm giá | C4 |
| B4 | Giao diện tự chuyển mã sang chữ hoa (`toUpperCase`) — nhập chữ thường vẫn dùng được (cần xác nhận) | — |
| B5 | Ô tổng tiền ở trang Checkout là **ô số sửa được** — tiện cho test giá trị biên (ví dụ đúng 300.000) | Kỹ thuật test |

Ghi chú thiết kế test: giỏ hàng chỉ nằm trong state React (`CartContext`), nên tải lại trang sẽ mất giỏ — phải đi bằng link trong app sau khi thêm sản phẩm. Lượt dùng (C5) chỉ được ghi sau khi bấm "Xác Nhận Thanh Toán". Mã có sẵn trong seed: `SAVE10`, `BIGBUY`, `VIP100` (2 lượt), `EXPIRED`.

### FR-17 — Quản lý coupon (admin, `frontend-admin/src/App.jsx` tab "Mã giảm giá", `POST/DELETE /api/admin/coupons`)

Đặc tả: Thêm / Xem / Xoá; `code` duy nhất, `type` là percent/fixed, `discount_value` dương, `expired_at` bắt buộc, `min_order_amount` ≥ 0, `max_uses_per_user` ≥ 1.

| # | Quan sát trong code | Quy tắc đặc tả bị ảnh hưởng |
|---|---|---|
| C1 | Backend không kiểm tra dữ liệu: `discount_value` âm hoặc bằng 0, `min_order_amount` âm, `max_uses_per_user` bằng 0 đều được lưu (giao diện chỉ có `min="1"` cho số lượt) | Quy tắc các trường |
| C2 | Mã trùng chỉ bị chặn nhờ ràng buộc UNIQUE của DB → hiện lỗi SQLite thô trong `alert()` | Mã duy nhất, thông báo lỗi |
| C3 | API admin chỉ kiểm tra token hợp lệ, **không** kiểm tra quyền admin | Phân quyền (liên quan FR-12) |
| C4 | Xoá không có hộp thoại xác nhận | Khả năng sử dụng (đặc tả không nói) |
| C5 | Giá trị phần trăm > 100 vẫn được chấp nhận | Giá trị biên hợp lý |

Ghi chú giao diện: form đăng nhập admin dùng placeholder "Email"/"Password" và nút "Login"; lỗi hiện bằng `window.alert` → test phải xử lý bằng `page.on('dialog')`.

## Ghi chú môi trường test

- Tài khoản (dữ liệu seed trong `backend/database.js`): admin `admin@eshop.com` / `Admin123!`, user `test@eshop.com` / `Test1234!`.
- `backend/database.js` xoá và tạo lại toàn bộ bảng **mỗi lần backend khởi động**, nên khởi động lại `node server.js` chính là reset dữ liệu.
- Các trình duyệt chạy song song dùng chung một database: phải tạo email/mã coupon riêng cho mỗi trình duyệt và mỗi lần chạy.
- Đăng nhập sai sẽ cộng 2 vào bộ đếm và khoá tài khoản 3 phút ở lần sai thứ 2 — test FR-09 không được nhập sai mật khẩu của `test@eshop.com`.
