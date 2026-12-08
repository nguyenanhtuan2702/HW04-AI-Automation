# Ma trận test case — tối thiểu 36 case

Mỗi chức năng cần ít nhất 12 test case, gồm positive, negative và edge/biên. Đề bài không quy định tỉ lệ giữa các loại.

## Pool A — chức năng: FR-01 Đăng ký tài khoản

Lần chạy mới nhất 2026-12-08T15:26Z trên Chromium, Firefox và WebKit (báo cáo `automation/reports/pool-a-2026-12-08T15-26-50.654Z`): 57 lượt chạy, 30 pass, 27 fail. Lần chạy trước (13:11Z, chưa có A-16–A-19): 45 lượt, 18 pass, 27 fail. "×3" = cùng kết quả trên cả 3 trình duyệt.

Tên test trong file JSON và báo cáo HTML giữ tiếng Anh; cột "Kịch bản" dưới đây là bản tiếng Việt tương ứng theo mã test.

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| A-01 | Họ tên, email chưa dùng và mật khẩu mạnh hợp lệ → đăng ký thành công, chuyển tới Đăng nhập | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-01` | Chuyển tới /login, tạo tài khoản | Có | Fail ×3 — BUG-FR01-01 |
| A-02 | Mật khẩu đúng 8 ký tự, có ký tự '$' được chấp nhận (biên dưới độ dài) | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-02` | Chuyển tới /login, tạo tài khoản | Có | Fail ×3 — BUG-FR01-01 |
| A-03 | Tài khoản vừa đăng ký đăng nhập được bằng chính thông tin đó | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-03` | Đăng ký thành công, đăng nhập xong header hiện "Chào, Le Van C" | Có | Fail ×3 — BUG-FR01-01 (dừng ở bước đăng ký) |
| A-04 | Mật khẩu 7 ký tự bị từ chối (dưới biên độ dài) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-04` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|tối thiểu)/` | Có | Pass ×3 (chưa kết luận khi A-01 còn fail; xem A-16–A-19) |
| A-05 | Mật khẩu không có chữ hoa bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-05` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ hoa)/` | Có | Pass ×3 (chưa kết luận khi A-01 còn fail; xem A-16–A-19) |
| A-06 | Mật khẩu không có chữ thường bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-06` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ thường)/` | Có | Pass ×3 (chưa kết luận khi A-01 còn fail; xem A-16–A-19) |
| A-07 | Mật khẩu không có chữ số bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-07` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|số)/` | Có | Pass ×3 (chưa kết luận khi A-01 còn fail; xem A-16–A-19) |
| A-08 | Mật khẩu không có ký tự đặc biệt bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-08` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|đặc biệt)/` | Có | Pass ×3 (chưa kết luận khi A-01 còn fail; xem A-16–A-19) |
| A-09 | Mật khẩu có dấu cách nhưng không có ký tự đặc biệt hợp lệ bị từ chối | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-09` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|đặc biệt)/` | Có | Fail ×3 — BUG-FR01-02 |
| A-10 | Bỏ trống Họ Tên bị chặn bởi kiểm tra trường bắt buộc | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-10` | Trình duyệt chặn submit; không gửi /api/register | Có | Pass ×3 |
| A-11 | Form đăng ký có ô Xác nhận mật khẩu | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-11` | Thấy ô "Xác nhận mật khẩu" | Có | Fail ×3 — BUG-FR01-03 |
| A-12 | Email không có '@' bị từ chối với lỗi về email | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-12` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — bị từ chối sai lý do (lỗi mật khẩu che mất kiểm tra email, xem A-14) |
| A-13 | Email đã đăng ký bị từ chối với lỗi về email | negative | Có sẵn user seed test@eshop.com | `pool-a.json#A-13` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — bị từ chối sai lý do (lỗi mật khẩu che mất kiểm tra trùng, xem A-15) |
| A-14 | Email sai định dạng bị từ chối dù mật khẩu qua được kiểm tra hiện tại của giao diện | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-14` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — BUG-FR01-04 |
| A-15 | Email trùng bị từ chối dù mật khẩu qua được kiểm tra hiện tại của giao diện | edge | Có sẵn user seed test@eshop.com | `pool-a.json#A-15` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — BUG-FR01-05 |
| A-16 | Mật khẩu 7 ký tự, có dấu cách, ngoài ra hợp lệ, bị từ chối (`Ab 1234`) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-16` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|tối thiểu)/` | Có | Pass ×3 |
| A-17 | Mật khẩu thiếu chữ hoa, có dấu cách, ngoài ra hợp lệ, bị từ chối (`valid 123`) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-17` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ hoa)/` | Có | Pass ×3 |
| A-18 | Mật khẩu thiếu chữ thường, có dấu cách, ngoài ra hợp lệ, bị từ chối (`VALID 123`) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-18` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ thường)/` | Có | Pass ×3 |
| A-19 | Mật khẩu thiếu chữ số, có dấu cách, ngoài ra hợp lệ, bị từ chối (`Valid abc`) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-19` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|số)/` | Có | Pass ×3 |

Ghi chú A-16–A-19: mật khẩu có dấu cách nên qua được điều kiện thêm của regex hiện tại; mỗi mật khẩu chỉ vi phạm đúng một quy tắc của đặc tả, nên khi bị từ chối thì chắc chắn là do quy tắc đó. A-04–A-08 được giữ nguyên và được đánh dấu "conclusive only if A-01 passes" trong báo cáo HTML.

## Pool B — chức năng: FR-09 Mã giảm giá

Lần chạy mới nhất 2026-12-08T15:58Z trên Chromium, Firefox và WebKit (báo cáo `automation/reports/pool-b-2026-12-08T15-57-57.710Z`): 63 lượt chạy, 51 pass, 12 fail. Các lần chạy trước: 15:29Z (chưa có B-21) 60 lượt, 48 pass, 12 fail; 14:26Z (chưa có B-19–B-21) 54 lượt, 42 pass, 12 fail.

Ô tổng tiền ở trang thanh toán cho sửa tay, nên test nhập thẳng giá trị biên; mọi sản phẩm mẫu đều ≥ 4.000.000 nên không thể chạm ngưỡng 300.000/500.000 bằng giỏ hàng thật.

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| B-01 | Mã phần trăm SAVE10 trên đơn 500.000 giảm 50.000 (10%) | positive | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-01` | Giảm 50.000, thành tiền 450.000 | Có | Fail ×3 — BUG-FR09-01 |
| B-02 | Mã cố định BIGBUY trên đơn 600.000 giảm 50.000 | positive | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-02` | Giảm 50.000, thành tiền 550.000 | Có | Pass ×3 |
| B-03 | Mã cố định VIP100 trên đơn 1.000.000 giảm 100.000 | positive | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-03` | Giảm 100.000, thành tiền 900.000 | Có | Pass ×3 |
| B-04 | BIGBUY áp dụng được khi tổng đúng bằng mức tối thiểu (500.000) | edge | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-04` | Giảm 50.000, thành tiền 450.000 | Có | Fail ×3 — BUG-FR09-02 |
| B-05 | VIP100 áp dụng được khi tổng đúng bằng mức tối thiểu (300.000) | edge | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-05` | Giảm 100.000, thành tiền 200.000 | Có | Fail ×3 — BUG-FR09-02 |
| B-06 | BIGBUY bị từ chối khi tổng thấp hơn mức tối thiểu 1 đồng (499.999) | negative | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-06` | Lỗi "chưa đủ giá trị tối thiểu" | Có | Pass ×3 |
| B-07 | SAVE10 bị từ chối khi tổng thấp hơn mức tối thiểu 1 đồng (299.999) | negative | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-07` | Lỗi "chưa đủ giá trị tối thiểu" | Có | Pass ×3 |
| B-08 | Mã đã hết hạn EXPIRED bị từ chối | negative | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-08` | Lỗi "hết hạn" | Có | Pass ×3 |
| B-09 | Mã không tồn tại bị từ chối | negative | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-09` | Lỗi "không tồn tại" | Có | Pass ×3 |
| B-10 | Nút Áp dụng bị vô hiệu khi ô mã để trống | negative | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-10` | Nút "Áp dụng" bị disable | Có | Pass ×3 |
| B-11 | Mã chữ thường 'vip100' được nhận như VIP100 | edge | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-11` | Giảm 100.000, thành tiền 900.000 | Có | Pass ×3 |
| B-12 | Mã có khoảng trắng hai đầu '  BIGBUY  ' vẫn được nhận | edge | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-12` | Giảm 50.000, thành tiền 550.000 | Có | Pass ×3 |
| B-13 | BIGBUY (1 lượt/người) bị từ chối sau một đơn đã hoàn tất | negative | User mới, đã hoàn tất 1 đơn dùng BIGBUY | `pool-b.json#B-13` | Lỗi "đã sử dụng mã này" | Có | Pass ×3 |
| B-14 | VIP100 (2 lượt/người) vẫn áp dụng ở đơn thứ hai | edge | User mới, đã hoàn tất 1 đơn dùng VIP100 | `pool-b.json#B-14` | Giảm 100.000, thành tiền 900.000 | Có | Pass ×3 |
| B-15 | VIP100 bị từ chối ở đơn thứ ba (đã đủ 2 lượt) | negative | User mới, đã hoàn tất 2 đơn dùng VIP100 | `pool-b.json#B-15` | Lỗi "đã sử dụng mã này" | Có | Pass ×3 |
| B-16 | Đơn đặt bằng VIP100 được lưu với tổng đã giảm | positive | User mới đăng nhập, giỏ có 1 sản phẩm, ở trang /checkout | `pool-b.json#B-16` | `GET /api/orders/my-orders` trả về đơn 900.000 | Có | Pass ×3 |
| B-17 | Khách chưa đăng nhập không vào được trang thanh toán để dùng mã | negative | Chưa đăng nhập, giỏ có 1 sản phẩm | `pool-b.json#B-17` | Hộp thoại yêu cầu đăng nhập, chuyển tới /login | Có | Pass ×3 |
| B-18 | API áp mã từ chối request không có JWT | negative | Không có token | `pool-b.json#B-18` | HTTP 401 hoặc 403 | Có | Fail ×3 — BUG-FR09-03 |
| B-19 | Mã hết hạn vào ngày mai vẫn dùng được hôm nay | edge | Mã cố định 50.000 ₫ có `expired_at` = ngày mai, tạo qua API admin; user mới đăng nhập, ở /checkout | `pool-b.json#B-19` | Áp dụng thành công, giảm 50.000, còn 550.000 | Có | Pass ×3 |
| B-20 | Mã có ngày hết hạn là hôm nay bị từ chối | edge | Như B-19 nhưng `expired_at` = hôm nay | `pool-b.json#B-20` | Lỗi "hết hạn" (đặc tả C2: ngày hiện tại phải **trước** `expired_at`) | Có | Pass ×3 (chạy sau 07:00 giờ Việt Nam, xem ghi chú) |
| B-21 | BIGBUY trên tổng giỏ hàng thật gồm 2 sản phẩm (không sửa ô tổng tiền) | positive | User mới đăng nhập, thêm 2 sản phẩm khác nhau vào giỏ | `pool-b.json#B-21` | Tổng tạm tính = tổng các dòng; ô tổng ở /checkout bằng tổng tạm tính; giảm 50.000, còn tổng − 50.000 | Có | Pass ×3 |

Ghi chú về chú thích trong báo cáo HTML: mọi case có user đăng nhập, trừ B-21, được gắn "edited total" vì tổng tiền được gõ thẳng vào ô sửa được; B-11/B-12 được gắn "exploratory (not required by the spec)" vì đặc tả không yêu cầu chuẩn hoá chữ hoa và khoảng trắng.

Ghi chú B-19/B-20: ngày được tính theo giờ máy chạy test, còn SUT so `new Date(expired_at)` (nửa đêm **UTC**) với thời điểm hiện tại. Vì vậy từ 00:00 đến 07:00 giờ Việt Nam, mã hết hạn "hôm nay" vẫn được chấp nhận và B-20 sẽ fail; đây là hành vi của SUT theo múi giờ, chưa ghi thành bug.

## Pool C — chức năng: FR-17 Quản lý mã giảm giá (CRUD)

Lần chạy mới nhất 2026-12-08T15:32Z trên Chromium, Firefox và WebKit (báo cáo `automation/reports/pool-c-2026-12-08T15-32-54.655Z`): 57 lượt chạy, 33 pass, 24 fail. Lần chạy trước (15:07Z, chưa có C-17–C-19): 48 lượt, 30 pass, 18 fail.

Form admin chỉ gửi được những giá trị mà ô nhập cho phép, nên C-14 đến C-16 gọi thẳng API `POST /api/admin/coupons` mà form dùng; C-19 gọi `DELETE /api/admin/coupons/:id` mà nút Xóa dùng.

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| C-01 | Tạo mã phần trăm với dữ liệu hợp lệ thì mã hiện trong danh sách | positive | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-01` | Hàng mới: Phần trăm, 15%, 200,000 ₫, 2099-12-31, 1 lần | Có | Pass ×3 |
| C-02 | Tạo mã cố định với dữ liệu hợp lệ thì mã hiện trong danh sách | positive | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-02` | Hàng mới: Cố định, 75,000 ₫, 100,000 ₫, 2099-06-30, 3 lần | Có | Pass ×3 |
| C-03 | Mã vừa tạo được lưu đúng các giá trị đã nhập | positive | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-03` | `GET /api/coupons` trả về đúng type, giá trị, tối thiểu, hạn dùng, số lượt | Có | Pass ×3 |
| C-04 | Danh sách hiện các mã seed và đánh dấu EXPIRED là hết hạn | positive | Admin đã đăng nhập, dữ liệu seed | `pool-c.json#C-04` | Có SAVE10, BIGBUY, VIP100, EXPIRED; hàng EXPIRED hiện "Hết hạn" | Có | Pass ×3 |
| C-05 | Xoá mã thì mã biến mất khỏi danh sách và khỏi hệ thống | positive | Admin đã đăng nhập; mã cần xoá được tạo trước qua API | `pool-c.json#C-05` | Hàng biến mất; API không còn mã đó | Có | Pass ×3 |
| C-06 | Đơn tối thiểu bằng 0 được chấp nhận (biên dưới) | edge | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-06` | Hàng mới: Cố định, 5,000 ₫, 0 ₫ | Có | Pass ×3 |
| C-07 | Mã trùng SAVE10 bị từ chối | negative | Admin đã đăng nhập; SAVE10 có sẵn | `pool-c.json#C-07` | API trả lỗi, có thông báo lỗi, vẫn chỉ 1 hàng SAVE10 | Có | Pass ×3 |
| C-08 | Giá trị giảm bằng 0 bị từ chối (phải dương) | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-08` | API trả lỗi, có thông báo lỗi, không thêm hàng | Có | Fail ×3 — BUG-FR17-01 |
| C-09 | Giá trị giảm âm bị từ chối | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-09` | API trả lỗi, có thông báo lỗi, không thêm hàng | Có | Fail ×3 — BUG-FR17-01 |
| C-10 | Đơn tối thiểu âm (-1) bị từ chối | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-10` | API trả lỗi, có thông báo lỗi, không thêm hàng | Có | Fail ×3 — BUG-FR17-02 |
| C-11 | Số lượt dùng tối đa bằng 0 bị form chặn | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-11` | Trình duyệt chặn submit, không gửi request tạo mã | Có | Pass ×3 |
| C-12 | Bỏ trống ngày hết hạn bị form chặn | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-12` | Trình duyệt chặn submit, không gửi request tạo mã | Có | Pass ×3 |
| C-13 | Bỏ trống mã bị form chặn | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-13` | Trình duyệt chặn submit, không gửi request tạo mã | Có | Pass ×3 |
| C-14 | API từ chối số lượt dùng tối đa bằng 0 thay vì tự lưu giá trị khác | negative | Token admin | `pool-c.json#C-14` | HTTP 4xx, không lưu mã | Có | Fail ×3 — BUG-FR17-03 |
| C-15 | API từ chối loại mã khác percent/fixed | negative | Token admin | `pool-c.json#C-15` | HTTP 4xx, không lưu mã | Có | Fail ×3 — BUG-FR17-04 |
| C-16 | User thường không tạo được mã qua API admin | negative | Token của user thường (tạo qua API) | `pool-c.json#C-16` | HTTP 401 hoặc 403, không lưu mã | Có | Fail ×3 — BUG-FR17-05 |
| C-17 | Giá trị phần trăm 100 được chấp nhận (biên trên) | edge | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-17` | Hàng mới: Phần trăm, 100%, 0 ₫ | Có | Pass ×3 |
| C-18 | Giá trị phần trăm 101 bị từ chối (ngay trên biên) | negative | Admin đã đăng nhập, ở tab Mã Giảm Giá | `pool-c.json#C-18` | API trả lỗi, có thông báo lỗi, không thêm hàng (giảm quá 100% đơn hàng là vô lý; đặc tả không ghi rõ giới hạn này) | Có | Fail ×3 — BUG-FR17-06 |
| C-19 | User thường không xoá được mã qua API admin | negative | Admin tạo mã qua API; token của user thường (tạo mới) | `pool-c.json#C-19` | `DELETE /api/admin/coupons/:id` trả 401 hoặc 403, mã vẫn còn | Có | Fail ×3 — BUG-FR17-05 |
