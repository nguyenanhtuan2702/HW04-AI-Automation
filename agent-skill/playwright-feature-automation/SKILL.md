---
name: playwright-feature-automation
description: Tự động hoá kiểm thử một chức năng web (EShop hoặc SUT tương tự) bằng Playwright: khảo sát code + DOM, thiết kế ≥12 test case, dữ liệu tách ra JSON, script data-driven chạy trên Chromium/Firefox/WebKit, báo cáo HTML có "Run by: <MSSV>", phân loại lỗi và viết bug report có bằng chứng. Dùng khi người dùng muốn "tự động hoá FR-xx", "viết test Playwright cho chức năng ...", hoặc thêm/sửa case cho bộ test data-driven đã có.
---

# Tự động hoá một chức năng bằng Playwright (data-driven, đa trình duyệt)

Skill này hướng dẫn agent đi hết một vòng tự động hoá cho **một** chức năng. Agent có **4 điểm dừng để người dùng duyệt**, và tuyệt đối không bịa bằng chứng. Skill được đúc kết từ bài HW04 (FR-01, FR-09, FR-17 trên EShop). Các lỗi hay gặp và cách tránh nằm trong `references/pitfalls.md`; **đọc file đó trước bước 3**.

## Đầu vào cần có (hỏi nếu thiếu, không tự đoán)

1. Mã và tên chức năng (ví dụ `FR-05 Xem danh sách & Tìm kiếm sản phẩm`), cùng đặc tả gốc (README hoặc tài liệu SUT).
2. MSSV để ghi vào tiêu đề báo cáo (`STUDENT_ID` trong `automation/.env`).
3. Tên "gói" (slug) cho file, ví dụ `fr-05`. Các file sẽ là `automation/test-data/<slug>.json`, `automation/tests/<slug>.spec.js` và `automation/reports/<slug>-<thời gian>`.
4. Nơi ghi tài liệu cho chức năng này. Mặc định là `docs/skill-demo/<FR>.md` nếu đây không phải chức năng chính của bài.

## Quy trình

### Bước 1 — Khảo sát (chỉ đọc, chưa viết code)
- Đọc đặc tả chức năng. Tách thành **các quy tắc kiểm được**, đánh số R1, R2, …
- Đọc code frontend (trang, component, context) và route backend liên quan. Ghi lại những chỗ code **lệch đặc tả**: đó là nghi vấn bug, chưa phải bug.
- Mở trang thật (browser hoặc `read_page`) để xem role và tên accessibility trước khi chọn locator. Ghi lại các nhãn không gắn với input, các nút không có role, các thông báo hiện bằng `alert()`.
- Ghi lại các trạng thái chỉ nằm trong bộ nhớ trình duyệt (ví dụ giỏ hàng trong React state: reload là mất), dữ liệu seed, cơ chế reset dữ liệu và các giới hạn như khoá tài khoản hay rate limit.

### Bước 2 — Thiết kế test case → **DỪNG, chờ người dùng duyệt**
- Thiết kế **≥ 12 case** gồm positive, negative và edge. Mỗi case ghi: mã, tiêu đề, loại, kỹ thuật (EP, BVA, state transition, error guessing, fault isolation), quy tắc đặc tả liên quan, dữ liệu và kết quả mong đợi **quan sát được**.
- Kết quả mong đợi lấy từ **đặc tả**, không lấy từ hành vi hiện tại của code. Chỗ nào đặc tả mơ hồ thì đánh dấu "thăm dò" và hỏi lại người dùng.
- Trình bày dạng bảng rồi dừng lại. Không viết code khi chưa được duyệt.

### Bước 3 — Dữ liệu và script
- Viết `automation/test-data/<slug>.json` theo mẫu `templates/feature-data.template.json`. Cần có:
  - Mảng `cases` ở cấp ngoài cùng.
  - Trường `baseUrl` ghi **tên biến môi trường** (`WEB_BASE_URL` hoặc `ADMIN_BASE_URL`).
  - Placeholder `{uid}` cho mọi giá trị phải duy nhất.
- Viết `automation/tests/<slug>.spec.js` theo mẫu `templates/feature.spec.template.js`:
  - Một vòng `for` duyệt qua các case.
  - Một `switch` theo `expected.outcome`.
  - Không viết cứng dữ liệu trong script.
- Dùng lại `utils/` (`loadTestData`, `uniqueSuffix`/`fillPlaceholders`, `parseVnd`, `api.js`, `dates.js`) và `pages/`. Chỉ thêm page object mới khi cần.
- Bộ test phải có **≥ 3 kiểu assertion** khác nhau, và ghi danh sách các kiểu này trong comment đầu file.
- Chọn locator theo thứ tự ưu tiên: `getByRole`, rồi `getByLabel` / `getByPlaceholder`, rồi `data-testid`, cuối cùng mới đến CSS.
- Dùng locator tự chờ và web-first assertion. **Không** dùng `waitForTimeout`.
- Mỗi test phải tự tạo dữ liệu riêng, không phụ thuộc thứ tự chạy giữa các test.
- Thông tin đăng nhập lấy từ `.env`, đăng nhập bằng `fetch` ngoài trình duyệt (`utils/api.js`). Không gõ mật khẩu admin vào trang.

### Bước 4 — Chạy thử trên Chromium, tự review → **DỪNG, báo cáo cho người dùng**
- Chạy thử chỉ trên Chromium:
  ```
  BASE_URL=<url> npx playwright test tests/<slug>.spec.js --project=chromium --reporter=line --output=../tmp/<slug>-dry
  ```
- Với **mỗi test fail**, quyết định đó là lỗi script, lỗi môi trường hay bug của SUT. Không kết luận là bug nếu chưa xác nhận lại độc lập (gọi API hoặc xem dữ liệu đã lưu).
- Tự review theo `references/pitfalls.md` và ghi các chỗ đã sửa thành bảng R1…Rn (vấn đề, cách phát hiện, cách sửa).
- Trình bày cho người dùng một bảng gồm: mã case, tên test, locator chính, assertion chứng minh điều gì, nguy cơ flaky. Không khẳng định test đúng chỉ vì nó chạy được.

### Bước 5 — Chạy chính thức trên 3 trình duyệt
- Khởi động lại backend nếu cần dữ liệu sạch, rồi chạy từ thư mục `automation`:
  ```
  node scripts/run-pool.mjs <slug>
  ```
  hoặc `npm run test:feature -- <slug>`.
- Kiểm tra trong báo cáo HTML:
  - Tiêu đề có dạng `Run by: <MSSV> | <ISO>`.
  - Có 0 flaky và 0 timeout.
- Nếu có timeout bất thường: đọc trace và kiểm tra CPU. **Không** tăng timeout hay thêm retry để che lỗi. Xử lý nguyên nhân, xoá báo cáo hỏng, chạy lại và ghi chuyện này vào nhật ký.

### Bước 6 — Bug và tài liệu → **DỪNG trước khi đăng issue**
- Viết bug report theo mẫu trong `references/evidence.md`. Mỗi bug cần các bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ, môi trường và ảnh hoặc file bằng chứng.
- Cập nhật ma trận test case, kết quả, bảng tự review và nhật ký AI. Prompt phải ghi **nguyên văn**. Phần "Review của sinh viên" để **sinh viên tự viết**.
- Chỉ tạo GitHub Issue khi người dùng đồng ý, và chỉ trên repo mà người dùng chỉ định.

### Bước 7 — Commit
- Mỗi thay đổi test có ý nghĩa là một commit. Chỉ commit có sửa `*.spec.js` mới được tính vào yêu cầu số commit. Commit chỉ thêm dữ liệu JSON thì **không** được tính.
- Không commit `.env`, token, cookie hay báo cáo của lần chạy hỏng. Chỉ push khi người dùng yêu cầu.

## Kết quả cần báo cáo cuối mỗi vòng
1. Số case đã thiết kế, đã tự động hoá và không tự động hoá được (kèm lý do).
2. Các file đã đổi và các kiểu assertion đã dùng.
3. Kết quả mỗi trình duyệt và đường dẫn báo cáo đã kiểm tra.
4. Phân loại từng fail: bug SUT, lỗi test hay môi trường, kèm bằng chứng.
5. Những điểm còn chờ người dùng quyết định.

## Ràng buộc trung thực
Không bịa kết quả, số liệu, ảnh chụp, lịch sử Git, bug, link issue hay tương tác AI. Không tự đặt kết quả mong đợi không có trong đặc tả. Người dùng vẫn là người chịu trách nhiệm review và phải hiểu mọi thứ được nộp.
