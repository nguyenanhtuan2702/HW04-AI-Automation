---
name: hw04-playwright-automation
version: 1.0.0
description: Quy trình dùng lại được, dựa trên bằng chứng thật, để xây dựng test Playwright data-driven cho bài HW04-AI (SUT EShop) trên Chromium, Firefox và WebKit.
---

# Skill tự động hoá Playwright cho HW04

## Mục đích

Hướng dẫn một AI coding agent đi qua quy trình tự động hoá mà không thay thế phần review của sinh viên và không bịa ra bằng chứng chạy test. Mỗi lần chỉ áp dụng cho một chức năng web EShop đã được chọn rõ ràng.

## Thông tin cần có

Trước khi sửa code, xác nhận:

1. MSSV và đường dẫn repo trên máy.
2. Mã/tên chức năng và Pool (A, B hoặc C), lấy đúng theo lựa chọn HW02 của sinh viên.
3. Yêu cầu/đặc tả liên quan của SUT và route giao diện hiện tại.
4. Test case thủ công đã có hoặc bản thiết kế test đã được duyệt.
5. URL gốc của SUT, cách chuẩn bị tài khoản test và giới hạn khi reset dữ liệu.

Nếu chưa biết chức năng nào được chọn, dừng phần việc riêng cho chức năng và hỏi lại. Không tự ý chọn chức năng khác.

## Quy trình

### 1. Khảo sát trước khi viết code

- Đọc yêu cầu của chức năng và phần code frontend/backend liên quan.
- Xem DOM thật và role/tên accessibility trước khi đề xuất locator.
- Lần theo các bước chuẩn bị, đăng nhập, thay đổi trạng thái và dọn dẹp.
- Xác định test nào chạy độc lập được, test nào cần dữ liệu tách riêng.
- Ghi lại các giả định và câu hỏi còn mở.

### 2. Thiết kế test

- Tạo ít nhất 12 test case cho chức năng.
- Có đủ case positive, negative và edge/biên khi yêu cầu cho phép.
- Mỗi case có mã riêng, mục tiêu, điều kiện trước, khoá dữ liệu, các bước và kết quả mong đợi quan sát được.
- Tránh case trùng lặp kiểm tra cùng một hành vi mà không tăng độ phủ.
- Không tự bịa yêu cầu; hành vi mong đợi còn mơ hồ thì đánh dấu để người duyệt xác nhận.

### 3. Chuẩn bị dữ liệu tách riêng

- Đặt dữ liệu đầu vào và giá trị mong đợi trong file `automation/test-data/pool-*.json` hoặc CSV tương ứng.
- Kiểm tra cấu trúc file và các trường bắt buộc trước khi chạy test.
- Không đặt ma trận dữ liệu của chức năng thành mảng/đối tượng viết cứng trong file `.spec.js`.
- Không đưa bí mật vào file dữ liệu được commit; thông tin đăng nhập lấy từ biến môi trường.
- Giá trị phải duy nhất (email, mã coupon) dùng placeholder `{uid}` để mỗi trình duyệt và mỗi lần chạy không trùng nhau.

### 4. Sinh script Playwright từng bước

- Mỗi lần chỉ thêm một nhóm kịch bản liên quan vào file `.spec.js` tương ứng.
- Ưu tiên `getByRole`, `getByLabel`, `getByPlaceholder` hoặc `data-testid` ổn định nếu giao diện hỗ trợ; nếu nhãn không gắn với input thì tìm theo dòng form chứa nhãn.
- Dùng locator tự chờ và web-first assertion thay vì `waitForTimeout`.
- Dùng ít nhất 3 kiểu assertion khác nhau trong bộ test của chức năng (ví dụ: hiển thị, nội dung/giá trị, URL, số lượng, bật/tắt, thuộc tính).
- Giữ các test độc lập; viết rõ phần chuẩn bị và dọn dẹp.
- Bật ảnh chụp, trace để có ngữ cảnh khi test fail (qua cấu hình Playwright).

### 5. Danh sách review của con người

Với mỗi kịch bản đã sinh, trình bày:

- Mã yêu cầu/test case ánh xạ với tên test.
- Lý do chọn locator và mức độ ổn định của nó.
- Các assertion và hành vi người dùng mà mỗi assertion chứng minh.
- Nguồn dữ liệu và cách dọn dẹp.
- Nguy cơ chạy chập chờn, phụ thuộc môi trường và các trường hợp biên còn thiếu.
- Thứ tự assertion: điểm đồng bộ phải là thứ thay đổi sau hành động (ví dụ hộp lỗi xuất hiện), không phải thứ đúng sẵn từ trước (ví dụ URL chưa đổi).

Không khẳng định test đúng chỉ vì nó chạy được. Yêu cầu sinh viên review logic và locator trước khi diễn giải kết quả.

### 6. Chạy trên nhiều trình duyệt

- Chạy chức năng trên Chromium, Firefox và WebKit.
- Dùng HTML reporter đã cấu hình và kiểm tra tiêu đề báo cáo hiển thị `Run by: <MSSV>` cùng thời gian ISO.
- Mỗi lần chạy một chức năng có một thư mục báo cáo riêng.
- Phân biệt lỗi sản phẩm với lỗi script test, lỗi cài trình duyệt và lỗi khởi động SUT.
- Tuyệt đối không bịa số liệu, ảnh chụp, thời gian hay kết quả pass.

### 7. Phân tích lỗi và bug

- Tái hiện độc lập nghi vấn lỗi trước khi gọi đó là bug sản phẩm (ví dụ đối chiếu database qua API).
- Kiểm tra case có bị lỗi khác "che mất" không (bị từ chối nhưng sai lý do); nếu có, thêm case cô lập lỗi.
- Ghi đúng các bước, kết quả mong đợi, kết quả thực tế, môi trường và ảnh chụp.
- Chỉ đề xuất tạo GitHub Issue sau khi sinh viên xác nhận đó là lỗi thật của SUT.
- Ghi lại các test case không tự động hoá được và lý do cụ thể.

### 8. Cập nhật bằng chứng bài tập

- Cập nhật `docs/TEST_CASE_MATRIX.md`, `docs/MAIN_REPORT.md`, `docs/BUG_REPORTS.md` và `docs/AI_AUDIT_LOG.md` bằng thông tin thật.
- Mỗi mục AI audit phải có công cụ, ngày giờ, prompt nguyên văn, kết quả và phần review của sinh viên.
- Để sinh viên tự viết AI Critique sau khi đã thấy lỗi thật và các chỗ sửa; độ dài 200–300 từ.
- Commit thay đổi script test theo từng bước. Chỉ commit có sửa `.spec.js`, `.spec.ts` hoặc script test tương đương mới được tính vào tối thiểu 8 commit.

## Kết quả cần báo cáo

Cuối mỗi vòng làm một chức năng, báo cáo:

1. Số test case đã thiết kế, đã tự động hoá và không tự động hoá được.
2. Các file đã thay đổi.
3. Các kiểu assertion đã dùng.
4. Các lần chạy trên trình duyệt và đường dẫn báo cáo đã kiểm tra.
5. Các lỗi được phân loại: lỗi sản phẩm, lỗi test hay vấn đề môi trường.
6. Các điểm review còn chờ sinh viên quyết định.

## Ràng buộc an toàn và trung thực

- Không bao giờ bịa test, kết quả test, lịch sử Git, bug, link issue, video hay tương tác AI.
- Không tự đặt ra lựa chọn chức năng hoặc kết quả mong đợi không có trong đặc tả SUT.
- Không commit thông tin đăng nhập, token, cookie hay dữ liệu cá nhân.
- Sinh viên vẫn chịu trách nhiệm review và hiểu toàn bộ code và bằng chứng nộp lên.
