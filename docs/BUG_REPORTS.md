# Báo cáo bug

Chỉ ghi các lỗi thật của SUT đã tái hiện được khi kiểm thử. Test script lỗi, môi trường cài sai hay test chạy chập chờn (flaky) không tự động được coi là bug của sản phẩm.

**Nơi tạo issue:** repo nhóm https://github.com/nguyenanhtuan2702/eshop-sut/issues (không phải repo HW04-AI-Automation). Mỗi issue phải kèm ảnh chụp và được liên kết lại vào file này.

Các nghi vấn lỗi tìm được khi đọc mã nguồn nằm trong `FEATURE_SELECTION.md`; chỉ ghi vào đây sau khi lần chạy test đã tái hiện được.

## FR-01 Đăng ký tài khoản — tái hiện ngày 2026-12-08

Cả 5 bug cho kết quả giống nhau trên Chromium, Firefox và WebKit. Issue **chưa được tạo**: mỗi bug chỉ được đăng lên repo nhóm sau khi sinh viên xem lại.

Môi trường chung: Windows 11 Home 10.0.26300; Chromium, Firefox và WebKit đi kèm Playwright 1.65.2; EShop commit `85af3ba`; lần chạy 2026-12-08T13:11Z.

### BUG-FR01-01 — Đăng ký từ chối mật khẩu mạnh hợp lệ có ký tự đặc biệt được phép

- **Mã issue / link GitHub:** Chưa tạo (đích: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Chức năng / yêu cầu:** FR-01 Đăng ký tài khoản — quy tắc mật khẩu mạnh
- **Điều kiện trước:** SUT vừa khởi động (dữ liệu seed), chưa đăng nhập
- **Các bước tái hiện:** Vào /register, nhập họ tên `Nguyen Van A`, một email chưa dùng, mật khẩu `Valid@123`, bấm **Đăng Ký**.
- **Kết quả mong đợi:** Tạo tài khoản và chuyển tới /login (mật khẩu thoả mọi quy tắc của FR-01).
- **Kết quả thực tế:** Hiện lỗi "Mật khẩu quá yếu!…", không tạo tài khoản. Regex phía client `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\s)[A-Za-z\d\s]{8,}$/` bắt buộc có dấu cách và không cho phép `@$!%*?&`, nên không mật khẩu nào đúng đặc tả có thể đăng ký.
- **Mức độ:** Cao
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-01-valid-password-rejected-chromium.png`
- **Test tự động liên quan:** A-01, A-02, A-03 trong `automation/tests/pool-a.spec.js`

### BUG-FR01-02 — Mật khẩu có dấu cách, không có ký tự đặc biệt lại được chấp nhận

- **Mã issue / link GitHub:** Chưa tạo (đích: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Chức năng / yêu cầu:** FR-01 — quy tắc mật khẩu mạnh
- **Điều kiện trước:** SUT vừa khởi động, chưa đăng nhập
- **Các bước tái hiện:** Vào /register, nhập email chưa dùng và mật khẩu `Valid 123`, bấm **Đăng Ký**.
- **Kết quả mong đợi:** Bị từ chối, vì dấu cách không thuộc nhóm ký tự đặc biệt được phép `@$!%*?&`.
- **Kết quả thực tế:** Tạo tài khoản và chuyển tới /login.
- **Mức độ:** Trung bình
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-09-space-password-accepted-chromium.png`
- **Test tự động liên quan:** A-09

### BUG-FR01-03 — Form đăng ký không có ô xác nhận mật khẩu

- **Mã issue / link GitHub:** Chưa tạo (đích: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Chức năng / yêu cầu:** FR-01 — bắt buộc có trường Xác nhận mật khẩu
- **Điều kiện trước:** SUT đang chạy
- **Các bước tái hiện:** Mở /register.
- **Kết quả mong đợi:** Có ô "Xác nhận mật khẩu" và hệ thống từ chối khi hai mật khẩu không khớp.
- **Kết quả thực tế:** Chỉ có một ô mật khẩu; không thể áp dụng quy tắc khớp mật khẩu.
- **Mức độ:** Trung bình
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-11-no-confirm-field-chromium.png`
- **Test tự động liên quan:** A-11

### BUG-FR01-04 — Email không có '@' vẫn đăng ký được

- **Mã issue / link GitHub:** Chưa tạo (đích: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Chức năng / yêu cầu:** FR-01 — email phải đúng định dạng
- **Điều kiện trước:** SUT vừa khởi động, chưa đăng nhập
- **Các bước tái hiện:** Vào /register, nhập email `fr01.invalid.example.com`, mật khẩu `Valid 123` (qua được kiểm tra hiện tại của giao diện), bấm **Đăng Ký**.
- **Kết quả mong đợi:** Bị từ chối với lỗi định dạng email; không lưu tài khoản.
- **Kết quả thực tế:** Chuyển tới /login; tài khoản được lưu với email sai định dạng (đã xác nhận qua `GET /api/admin/users`). Ô email là `type="text"` và backend không kiểm tra gì.
- **Mức độ:** Cao
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-14-invalid-email-accepted-chromium.png`
- **Test tự động liên quan:** A-14 (A-12 bị BUG-FR01-01 che mất)

### BUG-FR01-05 — Đăng ký lại được email đã tồn tại

- **Mã issue / link GitHub:** Chưa tạo (đích: https://github.com/nguyenanhtuan2702/eshop-sut/issues)
- **Chức năng / yêu cầu:** FR-01 — email phải duy nhất
- **Điều kiện trước:** Có sẵn user seed `test@eshop.com`
- **Các bước tái hiện:** Vào /register, nhập email đã có `test@eshop.com`, mật khẩu `Valid 123`, bấm **Đăng Ký**.
- **Kết quả mong đợi:** Bị từ chối với thông báo "email đã tồn tại"; không thêm dòng mới.
- **Kết quả thực tế:** Chuyển tới /login; sau lần chạy, `GET /api/admin/users` trả về 5 dòng có email `test@eshop.com`. Cột `users.email` không có ràng buộc UNIQUE và API không kiểm tra trùng.
- **Mức độ:** Cao
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-15-duplicate-email-accepted-chromium.png`
- **Test tự động liên quan:** A-15 (A-13 bị BUG-FR01-01 che mất)

## Mẫu bug — sao chép cho mỗi lỗi đã xác nhận

- **Mã issue / link GitHub:** TODO
- **Tiêu đề:** TODO
- **Chức năng / yêu cầu:** TODO
- **Môi trường:** Hệ điều hành, trình duyệt + phiên bản, commit SUT, ngày giờ
- **Điều kiện trước:** TODO
- **Các bước tái hiện:**
  1. TODO
  2. TODO
- **Kết quả mong đợi:** TODO
- **Kết quả thực tế:** TODO
- **Mức độ / ưu tiên:** TODO
- **Khả năng tái hiện:** TODO
- **Ảnh chụp:** TODO
- **Test tự động liên quan:** TODO
