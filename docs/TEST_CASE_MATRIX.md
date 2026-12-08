# Ma trận test case — tối thiểu 36 case

Mỗi chức năng cần ít nhất 12 test case, gồm positive, negative và edge/biên. Đề bài không quy định tỉ lệ giữa các loại.

## Pool A — chức năng: FR-01 Đăng ký tài khoản

Lần chạy 2026-12-08T13:11Z trên Chromium, Firefox và WebKit (báo cáo `automation/reports/pool-a-2026-12-08T13-11-12.497Z`): 45 lượt chạy, 18 pass, 27 fail. "×3" = cùng kết quả trên cả 3 trình duyệt.

Tên test trong file JSON và báo cáo HTML giữ tiếng Anh; cột "Kịch bản" dưới đây là bản tiếng Việt tương ứng theo mã test.

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| A-01 | Họ tên, email chưa dùng và mật khẩu mạnh hợp lệ → đăng ký thành công, chuyển tới Đăng nhập | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-01` | Chuyển tới /login, tạo tài khoản | Có | Fail ×3 — BUG-FR01-01 |
| A-02 | Mật khẩu đúng 8 ký tự, có ký tự '$' được chấp nhận (biên dưới độ dài) | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-02` | Chuyển tới /login, tạo tài khoản | Có | Fail ×3 — BUG-FR01-01 |
| A-03 | Tài khoản vừa đăng ký đăng nhập được bằng chính thông tin đó | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-03` | Đăng ký thành công, đăng nhập xong header hiện "Chào, Le Van C" | Có | Fail ×3 — BUG-FR01-01 (dừng ở bước đăng ký) |
| A-04 | Mật khẩu 7 ký tự bị từ chối (dưới biên độ dài) | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-04` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|tối thiểu)/` | Có | Pass ×3 |
| A-05 | Mật khẩu không có chữ hoa bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-05` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ hoa)/` | Có | Pass ×3 |
| A-06 | Mật khẩu không có chữ thường bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-06` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|chữ thường)/` | Có | Pass ×3 |
| A-07 | Mật khẩu không có chữ số bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-07` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|số)/` | Có | Pass ×3 |
| A-08 | Mật khẩu không có ký tự đặc biệt bị từ chối | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-08` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|đặc biệt)/` | Có | Pass ×3 |
| A-09 | Mật khẩu có dấu cách nhưng không có ký tự đặc biệt hợp lệ bị từ chối | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-09` | Ở lại /register, lỗi khớp `/mật khẩu.*(yếu\|không hợp lệ\|đặc biệt)/` | Có | Fail ×3 — BUG-FR01-02 |
| A-10 | Bỏ trống Họ Tên bị chặn bởi kiểm tra trường bắt buộc | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-10` | Trình duyệt chặn submit; không gửi /api/register | Có | Pass ×3 |
| A-11 | Form đăng ký có ô Xác nhận mật khẩu | positive | Ở trang /register, chưa đăng nhập | `pool-a.json#A-11` | Thấy ô "Xác nhận mật khẩu" | Có | Fail ×3 — BUG-FR01-03 |
| A-12 | Email không có '@' bị từ chối với lỗi về email | negative | Ở trang /register, chưa đăng nhập | `pool-a.json#A-12` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — bị từ chối sai lý do (lỗi mật khẩu che mất kiểm tra email, xem A-14) |
| A-13 | Email đã đăng ký bị từ chối với lỗi về email | negative | Có sẵn user seed test@eshop.com | `pool-a.json#A-13` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — bị từ chối sai lý do (lỗi mật khẩu che mất kiểm tra trùng, xem A-15) |
| A-14 | Email sai định dạng bị từ chối dù mật khẩu qua được kiểm tra hiện tại của giao diện | edge | Ở trang /register, chưa đăng nhập | `pool-a.json#A-14` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — BUG-FR01-04 |
| A-15 | Email trùng bị từ chối dù mật khẩu qua được kiểm tra hiện tại của giao diện | edge | Có sẵn user seed test@eshop.com | `pool-a.json#A-15` | Ở lại /register, lỗi khớp `/email/` | Có | Fail ×3 — BUG-FR01-05 |

## Pool B — chức năng: FR-09 Mã giảm giá

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| B-01 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-02 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-03 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-04 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-05 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-06 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-07 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-08 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-09 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-10 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-11 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| B-12 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |

## Pool C — chức năng: FR-17 Quản lý mã giảm giá (CRUD)

| Mã test | Kịch bản | Loại (positive / negative / edge) | Điều kiện trước | Khoá dữ liệu (JSON/CSV) | Kết quả mong đợi | Tự động hoá? | Kết quả trên trình duyệt / bằng chứng |
|---|---|---|---|---|---|---|---|
| C-01 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-02 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-03 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-04 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-05 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-06 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-07 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-08 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-09 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-10 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-11 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
| C-12 | TODO | TODO | TODO | TODO | TODO | Chưa | Chưa chạy |
