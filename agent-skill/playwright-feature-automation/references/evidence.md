# Bằng chứng, tài liệu và bug report

## 1. Phân loại một test fail

Đi theo thứ tự, dừng ở câu trả lời đầu tiên khớp:

1. **Lỗi môi trường?** Có timeout ở nhiều test cùng lúc, trace cho thấy bước mở trang hoặc kết nối mất rất lâu, server chưa chạy hoặc dữ liệu cũ còn sót lại.
   Cách xử lý: sửa môi trường, xoá báo cáo hỏng, chạy lại và ghi chuyện này vào nhật ký.
2. **Lỗi script?** Locator sai, assertion chạy trước khi trang thay đổi, dữ liệu đụng nhau giữa các trình duyệt, kết quả mong đợi không có trong đặc tả.
   Cách xử lý: sửa test, ghi vào bảng tự review R1…Rn.
3. **Bug SUT.** Chỉ kết luận khi:
   - test fail ổn định trên mọi trình duyệt có liên quan, và
   - đã xác nhận độc lập bằng cách gọi API hoặc đọc dữ liệu lưu trong DB.

   Lưu kết quả xác nhận vào `docs/evidence/<fr>/<case>-<mô tả>.txt`, và chụp ảnh màn hình (`.png`) ở trạng thái lỗi.

Case "thăm dò" (đặc tả không yêu cầu) fail thì **không** được ghi là bug. Chỉ ghi nhận xét.

## 2. Mẫu bug report (tiếng Việt)

```markdown
### BUG-<FR>-<nn> — <tóm tắt một dòng: hành động → sai ở đâu>

- **Mã issue / link GitHub:** (điền sau khi người dùng duyệt và issue đã được tạo)
- **Chức năng / yêu cầu:** <FR-xx> — <quy tắc đặc tả bị vi phạm>
- **Điều kiện trước:** <dữ liệu seed, tài khoản, trạng thái>
- **Các bước tái hiện:** 1. … 2. … 3. …
- **Kết quả mong đợi:** <lấy từ đặc tả>
- **Kết quả thực tế:** <điều quan sát được, kèm mã trạng thái API hoặc dữ liệu đã lưu>
- **Mức độ:** Cao / Trung bình / Thấp, kèm lý do ngắn
- **Khả năng tái hiện:** <số trình duyệt>/3, mọi lần chạy
- **Môi trường:** OS, phiên bản Playwright và trình duyệt, commit của SUT, thời điểm chạy (ISO)
- **Ảnh chụp / bằng chứng:** `docs/evidence/<fr>/...png`, `...txt`
- **Test tự động liên quan:** <mã case> trong `automation/tests/<slug>.spec.js`
```

## 3. Tạo GitHub Issue (chỉ khi người dùng đã đồng ý)

- Đặt tiêu đề dạng `[HW04][BUG-<FR>-<nn>] <tóm tắt>` và gắn nhãn `bug`.
- Repo đích lấy **đúng** theo lời người dùng chỉ định. Không bao giờ push code lên repo đó.
- Trước khi tạo, kiểm tra xem đã có issue trùng chưa: `gh issue list --search "<BUG-id> in:title"`. Mạng lỗi giữa chừng thì kiểm tra lại trước khi thử tạo lần nữa.
- Ảnh trong issue nhúng bằng link raw của repo bài làm, cố định theo commit hash.
- Sau khi tạo xong, điền link issue vào bug report.

## 4. Tài liệu cần cập nhật sau mỗi vòng

| Tài liệu | Nội dung |
|---|---|
| Ma trận test case | Mỗi case một dòng: mã, mục đích, kỹ thuật, dữ liệu, mong đợi, kết quả theo từng trình duyệt |
| Kết quả chạy | Thư mục báo cáo, thời điểm, số pass/fail/flaky của mỗi trình duyệt |
| Bảng tự review AI | R1…Rn: vấn đề, cách phát hiện, cách sửa, commit |
| Nhật ký AI | Prompt nguyên văn, công cụ và model, kết quả, phần đã sửa. Phần "Review của sinh viên" để trống cho sinh viên tự viết |
| Bug report | Theo mẫu ở mục 2 |

## 5. Những điều không được làm

- Sửa kết quả mong đợi cho khớp hành vi của SUT để test pass.
- Thêm `test.skip` hoặc `test.fixme` để giấu bug mà không ghi lý do vào tài liệu.
- Ghi số liệu không có trong báo cáo HTML thật.
- Viết thay sinh viên phần nhận xét, phần tự đánh giá hay lời thoại video.
