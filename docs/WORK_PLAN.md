# Kế hoạch thực hiện HW04-AI

## Phạm vi theo đề bài

- Bài cá nhân, thời lượng dự kiến 10 giờ. Hạn nộp theo link nộp bài trên Moodle (PDF không ghi ngày cụ thể).
- Chọn 3 chức năng web: mỗi Pool A, B, C một chức năng, giống lựa chọn ở HW02. Nếu chưa làm HW02 thì tự chọn 3 chức năng từ Pool A–C và giải thích lý do.
- Chuyển ít nhất 12 test case mỗi chức năng thành script tự động (tối thiểu 36 test case).
- Dữ liệu test để trong file CSV/JSON riêng, dùng ít nhất 3 kiểu assertion khác nhau, mỗi chức năng chạy trên Chromium, Firefox và WebKit.
- Tạo báo cáo HTML, review và sửa script do AI sinh ra, ghi bug thật vào báo cáo và GitHub Issues (kèm ảnh chụp), ghi lại các test case không tự động hoá được.
- Quay video YouTube ở chế độ unlisted, thuyết minh tiếng Việt, dài ít nhất 5 phút: chạy một script từ đầu đến cuối, chạy đa trình duyệt, mở báo cáo HTML, kể ít nhất một chỗ đã sửa trong script AI. Có face-cam hoặc chạy `whoami` và `hostname` trong terminal.
- Bắt buộc có AI Audit Report và AI Critique dài 200–300 từ.
- Repo GitHub public có ít nhất 8 commit có sửa file `.spec.js`, `.spec.ts` hoặc file test tương đương.

## Trình tự đề xuất

| Bước | Công việc | Điều kiện hoàn thành |
|---|---|---|
| 1 | Xác nhận 3 chức năng đã chọn ở HW02 | Ghi đủ một chức năng mỗi Pool A, B, C vào `FEATURE_SELECTION.md` |
| 2 | Clone và chạy EShop | Backend, web người dùng, web admin chạy được; đã xác nhận tài khoản test từ dữ liệu seed |
| 3 | Khảo sát từng chức năng | Đã ghi lại luồng giao diện, yêu cầu, locator và phụ thuộc |
| 4 | Thiết kế test | Ít nhất 12 test case positive/negative/edge mỗi chức năng trong `TEST_CASE_MATRIX.md` |
| 5 | Sinh script từng bước với AI | Mỗi bước và kết quả AI được ghi vào `AI_AUDIT_LOG.md` |
| 6 | Tách dữ liệu test | Mọi test đọc dữ liệu từ CSV/JSON; không dùng mảng/đối tượng viết cứng làm nguồn dữ liệu |
| 7 | Review và chỉnh sửa | Đã kiểm tra và ghi lại các vấn đề về locator, assertion, cách chờ và các trường hợp biên |
| 8 | Chạy đa trình duyệt | Mỗi chức năng chạy trên Chromium, Firefox, WebKit; mỗi lần chạy có báo cáo HTML riêng |
| 9 | Ghi nhận bug | Đã phân loại các lỗi thật; issue có ảnh chụp và các bước tái hiện |
| 10 | Lịch sử Git | Ít nhất 8 commit riêng biệt có sửa file test |
| 11 | Báo cáo và demo | Đủ báo cáo chính, AI Critique 200–300 từ, AI audit, commit log, bảng tổng kết trong README và link video ≥ 5 phút |
| 12 | Đóng gói nộp bài | File ZIP chứa đủ mục yêu cầu và đặt tên đúng quy định |

## Tên file ZIP nộp bài

`23120184_HW04_AI_Automation_<SelfAssessedGrade>.zip`, trong đó `<SelfAssessedGrade>` là điểm tự chấm gồm 3 chữ số, từ `000` đến `100`.

## Không được ngụy tạo

Kết quả chạy trên trình duyệt, thời gian trong báo cáo, commit Git, bug, ảnh chụp, link video và các tương tác với AI đều phải đến từ công việc và lần chạy thật. Các mẫu trong workspace này không phải là bằng chứng đã làm xong.
