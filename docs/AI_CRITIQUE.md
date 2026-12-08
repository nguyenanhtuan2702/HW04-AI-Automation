# AI Critique — bắt buộc, 200–300 từ

**Độ dài yêu cầu:** 200–300 từ. Chỉ viết sau khi đã sinh, review, sửa và chạy script thật. File này cố ý chỉ là khung gợi ý, không phải bài nhận xét viết sẵn cho phần việc chưa làm.

Trả lời đủ 3 câu hỏi trong một đoạn văn liền mạch 200–300 từ:

1. AI đã sai, thiên lệch hoặc thiếu sót ở đâu? Nêu ví dụ cụ thể từ script thật của bạn (ví dụ: locator không khớp DOM thực tế, assertion chỉ kiểm tra hiển thị mà không kiểm tra trạng thái kết quả, bỏ sót trường hợp biên, cách chờ gây chạy không ổn định).
2. Vì sao AI không tự phát hiện ra vấn đề? Xét các yếu tố: prompt chưa đủ cụ thể, thiếu ngữ cảnh ứng dụng, yêu cầu mơ hồ, giới hạn của mô hình, giao diện bất đồng bộ, dữ liệu test, hoặc thiếu phản hồi từ việc chạy thật.
3. Bạn rút ra nguyên tắc gì khi làm việc cùng AI trong bài này? Giải thích phần review và kiểm chứng bằng bằng chứng mà chính bạn đã thực hiện.

**Gợi ý ví dụ đã có từ FR-01** (xem `MAIN_REPORT.md` §6): locator `getByLabel` không dùng được vì label không gắn với input; thứ tự assertion có thể cho pass giả; case A-12/A-13 bị lỗi mật khẩu che mất nên phải thêm A-14/A-15.

**Bài viết:** TODO

**Số từ:** TODO (phải từ 200 đến 300 từ)
