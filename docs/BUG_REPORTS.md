# Báo cáo bug

Chỉ ghi các lỗi thật của SUT đã tái hiện được khi kiểm thử. Test script lỗi, môi trường cài sai hay test chạy chập chờn (flaky) không tự động được coi là bug của sản phẩm.

**Nơi tạo issue:** repo nhóm https://github.com/nguyenanhtuan2702/eshop-sut/issues (không phải repo HW04-AI-Automation). Mỗi issue phải kèm ảnh chụp và được liên kết lại vào file này.

**Đã tạo:** 14 issue [#216–#229](https://github.com/nguyenanhtuan2702/eshop-sut/issues?q=is%3Aissue%20HW04%20in%3Atitle) ngày 2026-12-08, tiêu đề dạng `[HW04][BUG-…]`, nhãn `bug`. Ảnh trong issue được nhúng từ repo HW04-AI-Automation (cố định ở commit `d79a8f5`); không có thay đổi nào được đẩy vào repo eshop-sut. Ảnh chụp trang Issues: `docs/evidence/issues/`.

Các nghi vấn lỗi tìm được khi đọc mã nguồn nằm trong `FEATURE_SELECTION.md`; chỉ ghi vào đây sau khi lần chạy test đã tái hiện được.

## FR-01 Đăng ký tài khoản — tái hiện ngày 2026-12-08

Cả 5 bug cho kết quả giống nhau trên Chromium, Firefox và WebKit. Issue đã được tạo trên repo nhóm sau khi sinh viên xem lại (#216–#220).

Môi trường chung: Windows 11 Home 10.0.26300; Chromium, Firefox và WebKit đi kèm Playwright 1.65.2; EShop commit `85af3ba`; lần chạy 2026-12-08T13:11Z.

### BUG-FR01-01 — Đăng ký từ chối mật khẩu mạnh hợp lệ có ký tự đặc biệt được phép

- **Mã issue / link GitHub:** [eshop-sut#216](https://github.com/nguyenanhtuan2702/eshop-sut/issues/216)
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

- **Mã issue / link GitHub:** [eshop-sut#217](https://github.com/nguyenanhtuan2702/eshop-sut/issues/217)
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

- **Mã issue / link GitHub:** [eshop-sut#218](https://github.com/nguyenanhtuan2702/eshop-sut/issues/218)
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

- **Mã issue / link GitHub:** [eshop-sut#219](https://github.com/nguyenanhtuan2702/eshop-sut/issues/219)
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

- **Mã issue / link GitHub:** [eshop-sut#220](https://github.com/nguyenanhtuan2702/eshop-sut/issues/220)
- **Chức năng / yêu cầu:** FR-01 — email phải duy nhất
- **Điều kiện trước:** Có sẵn user seed `test@eshop.com`
- **Các bước tái hiện:** Vào /register, nhập email đã có `test@eshop.com`, mật khẩu `Valid 123`, bấm **Đăng Ký**.
- **Kết quả mong đợi:** Bị từ chối với thông báo "email đã tồn tại"; không thêm dòng mới.
- **Kết quả thực tế:** Chuyển tới /login; sau lần chạy, `GET /api/admin/users` trả về 5 dòng có email `test@eshop.com`. Cột `users.email` không có ràng buộc UNIQUE và API không kiểm tra trùng.
- **Mức độ:** Cao
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr01/A-15-duplicate-email-accepted-chromium.png`
- **Test tự động liên quan:** A-15 (A-13 bị BUG-FR01-01 che mất)

## FR-09 Mã giảm giá — tái hiện ngày 2026-12-08

Cả 3 bug cho kết quả giống nhau trên Chromium, Firefox và WebKit. Issue đã được tạo (#221–#223).

Môi trường chung: Windows 11 Home 10.0.26300; Chromium, Firefox và WebKit đi kèm Playwright 1.65.2; EShop commit `85af3ba`; lần chạy 2026-12-08T14:26Z. Mỗi test dùng một user mới tạo qua API, nên số lượt dùng mã luôn bắt đầu từ 0.

### BUG-FR09-01 — Mã phần trăm tính sai: SAVE10 làm tổng tiền tăng thay vì giảm

- **Mã issue / link GitHub:** [eshop-sut#221](https://github.com/nguyenanhtuan2702/eshop-sut/issues/221)
- **Chức năng / yêu cầu:** FR-09 — công thức `discount_amount = total × discount_value / 100`
- **Điều kiện trước:** User đã đăng nhập, giỏ có 1 sản phẩm, đang ở /checkout
- **Các bước tái hiện:** Sửa ô "Tổng tiền thanh toán" thành `500000`, nhập mã `SAVE10`, bấm **Áp dụng**.
- **Kết quả mong đợi:** Tiết kiệm 50.000 ₫, thành tiền 450.000 ₫.
- **Kết quả thực tế:** "Tiết kiệm: -4,500,000 ₫", "Thành tiền: 5,000,000 ₫" — khách phải trả gấp 10 lần. Backend tính `Math.floor(total_amount * (1 - coupon.discount_value))`.
- **Mức độ:** Nghiêm trọng (sai tiền thanh toán)
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr09/B-01-percent-discount-wrong-chromium.png`
- **Test tự động liên quan:** B-01 trong `automation/tests/pool-b.spec.js`

### BUG-FR09-02 — Đơn có tổng đúng bằng mức tối thiểu bị từ chối

- **Mã issue / link GitHub:** [eshop-sut#222](https://github.com/nguyenanhtuan2702/eshop-sut/issues/222)
- **Chức năng / yêu cầu:** FR-09 C3 — tổng đơn **>=** `min_order_amount`
- **Điều kiện trước:** User đã đăng nhập, giỏ có 1 sản phẩm, đang ở /checkout
- **Các bước tái hiện:** Sửa tổng thành `500000`, nhập `BIGBUY` (tối thiểu 500.000), bấm **Áp dụng**. Lặp lại với tổng `300000` và mã `VIP100` (tối thiểu 300.000).
- **Kết quả mong đợi:** Mã được áp dụng (BIGBUY giảm 50.000; VIP100 giảm 100.000).
- **Kết quả thực tế:** "Đơn hàng chưa đủ giá trị tối thiểu 500,000 ₫ để áp dụng mã này" (tương tự với 300,000 ₫). Backend so sánh `total_amount > coupon.min_order_amount` thay vì `>=`. Dùng mã cố định để cô lập, không bị lẫn với BUG-FR09-01.
- **Mức độ:** Trung bình
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp:** `docs/evidence/fr09/B-04-min-boundary-rejected-chromium.png`, `docs/evidence/fr09/B-05-min-boundary-rejected-chromium.png`
- **Test tự động liên quan:** B-04, B-05

### BUG-FR09-03 — API áp mã giảm giá không yêu cầu đăng nhập

- **Mã issue / link GitHub:** [eshop-sut#223](https://github.com/nguyenanhtuan2702/eshop-sut/issues/223)
- **Chức năng / yêu cầu:** FR-09 C4 — người dùng phải có JWT hợp lệ
- **Điều kiện trước:** Backend đang chạy, không đăng nhập
- **Các bước tái hiện:** Gửi `POST /api/apply-coupon` với body `{"code":"VIP100","total_amount":1000000}` và không có header `Authorization`.
- **Kết quả mong đợi:** HTTP 401/403, không trả về số tiền giảm.
- **Kết quả thực tế:** HTTP 200, `{"success":true,"discount_amount":100000,"final_amount":900000,...}`. Giao diện chặn khách ở nút "Tiến hành thanh toán" (B-17 pass) nhưng API phía sau không kiểm tra; API còn nhận `user_id` do client gửi lên.
- **Mức độ:** Cao (bảo mật)
- **Khả năng tái hiện:** 3/3 lần chạy (API, không phụ thuộc trình duyệt)
- **Bằng chứng:** `docs/evidence/fr09/B-18-no-token-api-response.txt`
- **Test tự động liên quan:** B-18

### Quan sát ngoài phạm vi FR-09 (chưa ghi thành bug)

- Ô "Tổng tiền thanh toán" ở trang Checkout cho khách sửa tay và số đó được gửi thẳng lên `POST /api/checkout`: khách có thể tự đặt giá đơn hàng (thuộc FR-08 Checkout).
- Giỏ hàng không được xoá sau khi thanh toán thành công (thuộc FR-07/FR-08).

## FR-17 Quản lý mã giảm giá — tái hiện ngày 2026-12-08

Cả 6 bug cho kết quả giống nhau trên Chromium, Firefox và WebKit. Issue đã được tạo (#224–#229).

Môi trường chung: Windows 11 Home 10.0.26300; Chromium, Firefox và WebKit đi kèm Playwright 1.65.2; EShop commit `85af3ba`; lần chạy 2026-12-08T15:07Z, chạy lại 15:32Z sau khi thêm C-17–C-19. Nguyên nhân chung của BUG-FR17-01 đến 04 và 06: route `POST /api/admin/coupons` (`backend/server.js`) chèn thẳng `req.body` vào bảng `coupons` mà không kiểm tra giá trị nào; form admin cũng chỉ đặt `required` và `min="1"` cho một số ô.

### BUG-FR17-01 — Tạo được mã có giá trị giảm bằng 0 hoặc âm

- **Mã issue / link GitHub:** [eshop-sut#224](https://github.com/nguyenanhtuan2702/eshop-sut/issues/224)
- **Chức năng / yêu cầu:** FR-17 — giá trị giảm phải lớn hơn 0
- **Điều kiện trước:** Admin đã đăng nhập, mở tab **Mã Giảm Giá**
- **Các bước tái hiện:**
  1. Nhập mã `TESTZERO`, loại **Số tiền cố định**, số tiền `0`, đơn tối thiểu `0`, ngày hết hạn 31/12/2099, số lần `1`, bấm **Tạo mã**.
  2. Lặp lại với mã `TESTNEG`, loại **Phần trăm**, giá trị `-10`.
- **Kết quả mong đợi:** Báo lỗi, không tạo mã.
- **Kết quả thực tế:** API trả HTTP 200 `{"message":"Coupon created"}`, hai hàng mới hiện "0 ₫" và "-10%". Mã -10% khi áp vào đơn sẽ làm tăng số tiền phải trả.
- **Mức độ:** Trung bình
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/admin-list-C-10-minus1_C-14-max0-stored-as-1_C-08-zero.jpg` (hàng FR17ZERO…), `docs/evidence/fr17/admin-list-C-09-minus10pct_C-15-bogus-shown-as-fixed.jpg` (hàng FR17NEG…), `docs/evidence/fr17/C-08_C-16_api-verification.txt`
- **Test tự động liên quan:** C-08, C-09 trong `automation/tests/pool-c.spec.js`

### BUG-FR17-02 — Tạo được mã có đơn tối thiểu âm

- **Mã issue / link GitHub:** [eshop-sut#225](https://github.com/nguyenanhtuan2702/eshop-sut/issues/225)
- **Chức năng / yêu cầu:** FR-17 — đơn tối thiểu phải ≥ 0
- **Điều kiện trước:** Admin đã đăng nhập, mở tab **Mã Giảm Giá**
- **Các bước tái hiện:** Nhập mã `TESTMINNEG`, loại **Số tiền cố định**, số tiền `5000`, đơn tối thiểu `-1`, ngày hết hạn 31/12/2099, số lần `1`, bấm **Tạo mã**.
- **Kết quả mong đợi:** Báo lỗi, không tạo mã.
- **Kết quả thực tế:** HTTP 200, hàng mới hiện đơn tối thiểu "-1 ₫".
- **Mức độ:** Thấp
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/admin-list-C-10-minus1_C-14-max0-stored-as-1_C-08-zero.jpg` (hàng FR17MINNEG…), `docs/evidence/fr17/C-08_C-16_api-verification.txt`
- **Test tự động liên quan:** C-10

### BUG-FR17-03 — API nhận số lần dùng tối đa = 0 nhưng âm thầm lưu thành 1

- **Mã issue / link GitHub:** [eshop-sut#226](https://github.com/nguyenanhtuan2702/eshop-sut/issues/226)
- **Chức năng / yêu cầu:** FR-17 — số lần dùng tối đa mỗi người phải ≥ 1
- **Điều kiện trước:** Có token admin
- **Các bước tái hiện:** Gửi `POST /api/admin/coupons` (header `Authorization: Bearer <token admin>`) với body `{"code":"TESTMAX0","type":"fixed","discount_value":5000,"min_order_amount":0,"expired_at":"2099-12-31","max_uses_per_user":0}`.
- **Kết quả mong đợi:** HTTP 4xx, không lưu mã.
- **Kết quả thực tế:** HTTP 200 và mã được lưu với `max_uses_per_user: 1` do code dùng `max_uses_per_user || 1`. Client không được báo rằng giá trị đã bị đổi. Form admin chặn được giá trị 0 (C-11 pass) nhưng API phía sau thì không.
- **Mức độ:** Thấp
- **Khả năng tái hiện:** 3/3 lần chạy (API, không phụ thuộc trình duyệt)
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/C-08_C-16_api-verification.txt`, hàng FR17APIMAX0… "1 lần" trong `docs/evidence/fr17/admin-list-C-10-minus1_C-14-max0-stored-as-1_C-08-zero.jpg`
- **Test tự động liên quan:** C-14

### BUG-FR17-04 — API nhận loại mã không hợp lệ, danh sách hiển thị sai thành "Cố định"

- **Mã issue / link GitHub:** [eshop-sut#227](https://github.com/nguyenanhtuan2702/eshop-sut/issues/227)
- **Chức năng / yêu cầu:** FR-17 — loại mã chỉ là `percent` hoặc `fixed`
- **Điều kiện trước:** Có token admin
- **Các bước tái hiện:** Gửi `POST /api/admin/coupons` với token admin và body có `"type":"bogus"` (các trường khác hợp lệ), rồi mở tab **Mã Giảm Giá**.
- **Kết quả mong đợi:** HTTP 4xx, không lưu mã.
- **Kết quả thực tế:** HTTP 200, mã được lưu với `type: "bogus"`. Trang admin hiển thị hàng này là "Cố định" (vì mọi loại khác `percent` đều hiện như vậy), nên admin không thấy dữ liệu sai.
- **Mức độ:** Thấp
- **Khả năng tái hiện:** 3/3 lần chạy (API, không phụ thuộc trình duyệt)
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/admin-list-C-09-minus10pct_C-15-bogus-shown-as-fixed.jpg` (hàng FR17BADTYPE…), `docs/evidence/fr17/C-08_C-16_api-verification.txt`
- **Test tự động liên quan:** C-15

### BUG-FR17-05 — User thường tạo và xoá được mã giảm giá qua API admin

- **Mã issue / link GitHub:** [eshop-sut#228](https://github.com/nguyenanhtuan2702/eshop-sut/issues/228)
- **Chức năng / yêu cầu:** FR-17 (chỉ admin được quản lý mã), FR-12 phân quyền
- **Điều kiện trước:** Một tài khoản role `user` (đăng ký qua `/api/register`) đã đăng nhập và có token
- **Các bước tái hiện:**
  1. Gửi `POST /api/admin/coupons` với header `Authorization: Bearer <token của user thường>` và body một mã hợp lệ.
  2. Admin tạo một mã khác; gửi `DELETE /api/admin/coupons/<id>` với token của user thường.
- **Kết quả mong đợi:** Cả hai request trả HTTP 403; mã ở bước 1 không được lưu, mã ở bước 2 vẫn còn.
- **Kết quả thực tế:** Cả hai trả HTTP 200 (`{"message":"Coupon created"}` và `{"message":"Coupon deleted"}`): user thường tạo được mã và xoá được mã của admin. Middleware `authenticateToken` chỉ kiểm tra token có hợp lệ, không kiểm tra `role === 'admin'`. Bất kỳ khách hàng nào cũng có thể tự tạo mã giảm lớn cho mình.
- **Mức độ:** Nghiêm trọng (bảo mật)
- **Khả năng tái hiện:** 3/3 lần chạy (API, không phụ thuộc trình duyệt)
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/C-08_C-16_api-verification.txt`, `docs/evidence/fr17/C-19_delete-with-user-token.txt`
- **Test tự động liên quan:** C-16 (tạo), C-19 (xoá)

### BUG-FR17-06 — Tạo được mã phần trăm lớn hơn 100%

- **Mã issue / link GitHub:** [eshop-sut#229](https://github.com/nguyenanhtuan2702/eshop-sut/issues/229)
- **Chức năng / yêu cầu:** FR-17 — giá trị giảm. Đặc tả chỉ ghi giá trị phải dương; giới hạn ≤ 100% được suy ra từ công thức của FR-09 (`total × discount_value / 100`): giá trị lớn hơn 100 làm số tiền giảm vượt tổng đơn và thành tiền bị âm. Vì có căn cứ từ chính đặc tả nên vẫn tạo issue, và issue ghi rõ đây là quy tắc suy ra.
- **Điều kiện trước:** Admin đã đăng nhập, mở tab **Mã Giảm Giá**
- **Các bước tái hiện:** Nhập mã `TESTP101`, loại **Phần trăm**, giá trị `101`, đơn tối thiểu `0`, ngày hết hạn 31/12/2099, số lần `1`, bấm **Tạo mã**.
- **Kết quả mong đợi:** Báo lỗi, không tạo mã (giá trị 100 vẫn được chấp nhận, C-17 pass).
- **Kết quả thực tế:** HTTP 200, hàng mới hiện "101%".
- **Mức độ:** Thấp
- **Khả năng tái hiện:** 3/3 trình duyệt, mọi lần chạy
- **Ảnh chụp / bằng chứng:** `docs/evidence/fr17/admin-list-C-18-percent-101.jpg` (hàng FR17P101…), báo cáo `automation/reports/pool-c-2026-12-08T15-32-54.655Z`, case C-18
- **Test tự động liên quan:** C-18

### Quan sát FR-17 (chưa ghi thành bug)

- Tạo mã trùng (C-07) bị từ chối đúng, nhưng backend trả HTTP 500 và admin thấy nguyên thông báo SQLite `Lỗi: SQLITE_CONSTRAINT: UNIQUE constraint failed: coupons.code` thay vì câu dễ hiểu và mã 409.
- SUT không có giao diện hay API sửa mã (chữ U trong CRUD), nên không có test cho thao tác sửa.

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
