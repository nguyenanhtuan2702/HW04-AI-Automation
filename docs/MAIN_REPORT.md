# HW04-AI — Báo cáo kiểm thử tự động

**MSSV:** 23120184  
**Họ tên:** Nguyễn Anh Tuấn  
**Môn học:** Kiểm thử phần mềm  
**SUT:** EShop — https://github.com/ttbhanh/eshop-sut  
**Công cụ tự động hoá:** Playwright (JavaScript)  
**Trình duyệt:** Chromium, Firefox, WebKit

## 1. Giới thiệu và phạm vi

Mô tả SUT, mục tiêu bài tập và 3 chức năng đã chọn. Nêu rõ các lựa chọn này có giống HW02 hay không.

## 2. Lựa chọn chức năng

Tham khảo `FEATURE_SELECTION.md`. Giải thích vì sao mỗi chức năng nằm trong phạm vi kiểm thử.

## 3. Thiết kế test

Tóm tắt các kỹ thuật thiết kế test, độ phủ positive/negative/edge, chiến lược dữ liệu test và ít nhất 3 kiểu assertion. Liên kết tới `TEST_CASE_MATRIX.md`.

## 4. Kiến trúc automation

Mô tả cấu hình Playwright, các project trình duyệt, fixture/hàm hỗ trợ, file dữ liệu tách riêng, cách chọn locator, cách chờ và cấu hình báo cáo.

## 5. Quy trình sinh script có AI hỗ trợ

Mô tả các prompt đã dùng theo từng bước để sinh test. Liên kết tới toàn bộ `AI_AUDIT_LOG.md`.

## 6. Review và phân tích thiếu sót

Với mỗi chức năng, giải thích:
- AI đã sinh sai hoặc thiếu ở đâu.
- Phát hiện vấn đề bằng cách nào.
- Đã sửa thế nào và vì sao cách sửa đáng tin cậy hơn.
- Các hạn chế còn lại hoặc test case không tự động hoá được, kèm lý do.

### FR-01 Đăng ký tài khoản

**AI tự review (AI thực hiện trước khi chạy; sinh viên phải bổ sung phần review của chính mình bên dưới):**

| # | Vấn đề trong bản nháp đầu của AI / rủi ro phát hiện được | Cách phát hiện | Cách sửa |
|---|---|---|---|
| R1 | `getByLabel('Email')` không dùng được: `<label>` của SUT không gắn `for`/`id` với input | Xem cây accessibility trên trình duyệt thật (các input không có tên) | Tìm input qua dòng form có nhãn đúng chữ đó (`RegisterPage.field()`) |
| R2 | Case "đăng ký hợp lệ" kiểm tra "không có hộp lỗi" trước khi kiểm tra URL — có thể pass ngay lập tức trước khi cú click có tác dụng | Review thứ tự assertion | Kiểm tra URL (`toHaveURL(/\/login$/)`) trước, đếm hộp lỗi sau |
| R3 | Với các case bị từ chối, nếu kiểm tra "vẫn ở /register" trước thì sẽ pass ngay (race: URL chưa kịp đổi) | Suy luận về thời điểm chuyển trang phía client | Dùng hộp lỗi làm điểm đồng bộ (chờ `toBeVisible`), sau đó mới kiểm tra nội dung và URL |
| R4 | A-12/A-13 (email sai định dạng / email trùng) bị từ chối chỉ vì lỗi mật khẩu xảy ra trước, nên quy tắc về email chưa hề được kiểm tra | Thông báo lỗi khi fail là lỗi mật khẩu, không phải lỗi email | Thêm case cô lập lỗi A-14/A-15 dùng mật khẩu qua được kiểm tra hiện tại của giao diện; đối chiếu kết quả trong database |
| R5 | Comment đầu file ghi có assertion trên response mạng nhưng code không có; có hằng số không dùng | Review code | Sửa comment, xoá hằng số |
| R6 | Các trình duyệt chạy song song dùng chung một SQLite DB, email cố định sẽ bị trùng | Phân tích `database.js` | Dùng `{uid}` trong JSON, thay theo từng trình duyệt và từng lần chạy (`utils/unique.js`) |

**Hạn chế đã biết:** hộp lỗi được tìm theo class CSS (`div[class*="bg-red"]`) vì SUT không gán `role="alert"`; đây là locator dễ vỡ nhất trong bộ test.

**Không tự động hoá:** "mật khẩu xác nhận không khớp thì bị từ chối" — ô này không tồn tại (BUG-FR01-03), nên A-11 chỉ kiểm tra sự có mặt của ô.

**Review của sinh viên:** TODO — những gì bạn tự kiểm tra, sửa hoặc bác bỏ.

## 7. Kết quả chạy

| Chức năng | Số test case thiết kế | Đã tự động hoá | Chromium | Firefox | WebKit | Đường dẫn báo cáo HTML |
|---|---:|---:|---|---|---|---|
| Pool A — FR-01 | 15 | 15 | 6 pass / 9 fail | 6 pass / 9 fail | 6 pass / 9 fail | `automation/reports/pool-a-2026-12-08T13-11-12.497Z` |
| Pool B — FR-09 | TODO | TODO | Chưa chạy | Chưa chạy | Chưa chạy | TODO |
| Pool C — FR-17 | TODO | TODO | Chưa chạy | Chưa chạy | Chưa chạy | TODO |
| **Tổng** | **TODO** | **TODO** |  |  |  |  |

Ghi số lượng pass, fail, skip và flaky thực tế. Thêm ảnh chụp hoặc link tới các báo cáo HTML thật.

## 8. Bug tìm được

Với mỗi bug thật của sản phẩm, ghi: mã, tiêu đề, mức độ, môi trường, các bước tái hiện, kết quả mong đợi, kết quả thực tế, ảnh chụp và link GitHub Issue. Nếu không tìm được bug thật, nêu phạm vi đã kiểm thử và các hạn chế thay vì bịa ra bug. Chi tiết: `BUG_REPORTS.md`.

## 9. Phân tích đa trình duyệt

So sánh kết quả thực tế giữa các trình duyệt. Giải thích mọi khác biệt riêng theo trình duyệt và cho biết đó là lỗi sản phẩm, lỗi test hay vấn đề môi trường.

## 10. Video demo

Link YouTube (unlisted): TODO  
Thời lượng: TODO  
Nội dung bằng chứng đã quay: TODO

## 11. Kết luận

Tóm tắt độ phủ, rủi ro còn lại và bài học rút ra khi review automation do AI sinh.

## Phụ lục

- Phụ lục A — AI Audit Report (`AI_AUDIT_LOG.md`)
- Phụ lục B — AI Critique (`AI_CRITIQUE.md`, 200–300 từ)
- Phụ lục C — Git commit log (`GIT_COMMIT_LOG.txt`)
- Phụ lục D — Báo cáo bug và ảnh chụp (`BUG_REPORTS.md`, `evidence/`)
