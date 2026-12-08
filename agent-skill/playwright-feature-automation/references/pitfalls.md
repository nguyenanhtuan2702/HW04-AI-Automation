# Các lỗi hay gặp khi AI sinh test Playwright (rút ra từ HW04)

Mỗi mục gồm: **triệu chứng**, **ví dụ thật**, **cách làm đúng**. Dùng bảng này để tự review ở bước 4.

## Đồng bộ và thứ tự assertion

| # | Triệu chứng | Ví dụ thật trong HW04 | Cách làm đúng |
|---|---|---|---|
| P1 | Assertion "không có gì xảy ra" pass ngay lập tức | FR-01: kiểm tra "vẫn ở /register" trước khi trang kịp chuyển; FR-17: "không có hàng mới" trước khi danh sách tải lại | Đồng bộ trên thứ **thay đổi sau hành động**: hộp lỗi xuất hiện, response API, request bị đếm. Kiểm tra "không có gì" ở **sau cùng** |
| P2 | Case "đăng ký hợp lệ" pass dù hành động chưa có tác dụng | FR-01 A-01: đếm hộp lỗi = 0 trước khi kiểm tra URL | Kiểm tra kết quả tích cực trước (`toHaveURL`), rồi mới tới phần phủ định |
| P3 | Form chặn hay server từ chối: không phân biệt được | FR-17 C-11–C-13 | Đếm request gửi đi (`page.on('request')`), đọc `validity` của đúng ô nhập |

## Lỗi bị che (fault masking)

| # | Triệu chứng | Ví dụ | Cách làm đúng |
|---|---|---|---|
| P4 | Case negative pass nhưng **sai lý do** | FR-01 A-12/A-13: lỗi email bị lỗi mật khẩu chặn trước | Thêm case cô lập: dữ liệu qua được mọi kiểm tra khác, chỉ vi phạm đúng một quy tắc (A-14/A-15, A-16–A-19) |
| P5 | Case đối chứng hợp lệ fail, nên các case bị từ chối không chứng minh được gì | FR-01 A-01 fail khiến A-04–A-08 "chưa kết luận" | Gắn annotation trong báo cáo (`conclusive only if A-01 passes`) và ghi rõ trong review |
| P6 | Hai bug chồng lên nhau | FR-09: lỗi công thức phần trăm che lỗi ngưỡng | Test biên dùng loại dữ liệu không dính bug kia (mã cố định thay cho mã phần trăm) |

## Dữ liệu và cách ly giữa các test

| # | Triệu chứng | Ví dụ | Cách làm đúng |
|---|---|---|---|
| P7 | Các trình duyệt chạy song song đụng nhau (trùng email/mã, số lượt dùng bị cộng dồn) | FR-01, FR-09 C5 | Dùng `{uid}` (tên trình duyệt + thời gian + chuỗi ngẫu nhiên); mỗi test tạo user riêng qua API |
| P8 | Tải lại trang làm mất trạng thái | Giỏ hàng chỉ nằm trong React state | Đi bằng link trong app, không dùng `page.goto` giữa chừng |
| P9 | Ngày tháng phụ thuộc múi giờ | FR-09 B-20: SUT so với nửa đêm UTC | Sinh ngày lúc chạy (`utils/dates.js`) và ghi giới hạn theo giờ vào tài liệu |
| P10 | Kiểm tra trên một con số bị sửa tay, không phải dữ liệu thật | FR-09: ô tổng tiền sửa được | Thêm một case đi đường thật (B-21: tổng giỏ hàng thật) và gắn annotation "edited total" cho các case còn lại |

## Locator và định dạng

| # | Triệu chứng | Ví dụ | Cách làm đúng |
|---|---|---|---|
| P11 | `getByLabel` không tìm thấy gì | `<label>` không có `for`/`id` | Tìm qua dòng form chứa nhãn có đúng chữ đó, hoặc qua placeholder |
| P12 | Khớp chuỗi con khớp nhầm | "Giỏ Hàng" khớp cả "Giỏ hàng của bạn đang trống" | `exact: true` hoặc regex có `^…$` |
| P13 | So sánh tiền bị lệch theo locale | `toLocaleString()` khác nhau giữa các trình duyệt | So sánh **số** (`parseVnd`); nếu bắt buộc so chuỗi thì cố định `test.use({ locale: 'en-US' })` |
| P14 | Gọi nhầm API | `res.status()` trên `Response` của `fetch` (thuộc tính, không phải hàm) | Phân biệt `APIResponse` của Playwright (`status()`) và `fetch` (`status`) |

## Bảo mật và bằng chứng

| # | Triệu chứng | Ví dụ | Cách làm đúng |
|---|---|---|---|
| P15 | Mật khẩu lọt vào trace hoặc video của báo cáo | Đăng nhập admin bằng form | Đăng nhập bằng `fetch` ngoài trình duyệt, chỉ đưa token vào qua `addInitScript` |
| P16 | Gọi fail là bug khi chưa xác nhận | — | Gọi lại API hoặc đọc dữ liệu đã lưu, lưu kết quả vào `docs/evidence/...` |
| P17 | Giao diện chặn nhưng API không chặn | FR-09 B-18, FR-17 C-14/C-16/C-19 | Kiểm tra cả hai tầng: case giao diện **và** case gọi thẳng API mà giao diện dùng |

## Môi trường

| # | Triệu chứng | Ví dụ | Cách làm đúng |
|---|---|---|---|
| P18 | Hàng loạt timeout chỉ ở Firefox hoặc WebKit | CPU 100% do ứng dụng khác; mở trang mất 35 s | Đọc trace (thời gian từng bước), kiểm tra CPU, xử lý nguyên nhân rồi chạy lại. **Không** tăng timeout hay retry để che |
| P19 | Dữ liệu sót lại từ lần chạy trước | Mã test vẫn còn trong DB | Khởi động lại backend trước lần chạy chính thức (EShop seed lại DB mỗi lần khởi động) |
