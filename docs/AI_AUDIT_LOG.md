# AI Audit Report — HW04-AI

Đề bài yêu cầu khai báo rõ việc dùng AI và ghi nhật ký từng lần tương tác gồm: tên công cụ AI, ngày giờ, prompt và kết quả AI trả về. Mỗi lần dùng AI cho bài này thêm một mục mới, đủ chi tiết để giảng viên kiểm tra lại quy trình.

Prompt được giữ **nguyên văn** như đã gõ (kể cả lỗi chính tả); phần mô tả kết quả viết bằng tiếng Việt.

## Khai báo

"I use AI tools for the following tasks" (câu khai báo theo đề bài): tôi dùng AI cho các việc sau — phân tích đề bài và dựng khung workspace (ChatGPT); review project, phân tích SUT, thiết kế test, sinh script Playwright, chạy test, soạn nháp báo cáo bug và chuyển tài liệu sang tiếng Việt (Claude Code). Các lần tương tác tiếp theo sẽ được thêm bên dưới; cập nhật khai báo này nếu công cụ hoặc phạm vi thay đổi.

## Tương tác 001

- **Công cụ AI:** ChatGPT (OpenAI)
- **Ngày giờ:** 2026-12-08 19:20 +07:00 (Asia/Ho_Chi_Minh)
- **Prompt:** “Đọc bài tập này và gửi cho tui thư mục hw này và chuẩn bị cho tui thư mục repo đó để tui bắt đầu làm”
- **Kết quả AI:** Đọc file PDF 8 trang của HW04; tóm tắt các yêu cầu: chọn chức năng, tối thiểu 36 case, dữ liệu test tách riêng, 3 kiểu assertion, 3 trình duyệt, báo cáo HTML có MSSV và thời gian ISO, review của sinh viên, video demo, AI critique/audit và 8 commit script test; dựng workspace khởi đầu và khung Playwright. Mã nguồn EShop chưa được clone vì môi trường đó không truy cập được GitHub. Toàn bộ tương tác nằm trong các file đã tạo và đoạn chat đó.

## Tương tác 002

- **Công cụ AI:** Claude Code (ứng dụng desktop), mô hình Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~19:40 +07:00
- **Nhiệm vụ:** Đối chiếu workspace khởi đầu với yêu cầu đề bài
- **Prompt nguyên văn:**

```text
Tui chọn 3 FR là 1,9,17 hiện tại bạn xem thư mục PJ hiện tại đã ổn chưa
```

- **Kết quả AI:** Đọc PDF và mọi file trong workspace. Kết luận: cấu trúc khớp với các sản phẩm phải nộp; nội dung của cả 3 chức năng vẫn là TODO; chưa clone SUT; chưa cài thư viện, chưa có commit và remote; MSSV vẫn là placeholder. Cảnh báo dữ liệu bị đụng nhau khi chạy song song (cần email/mã coupon duy nhất) và cần reset dữ liệu.
- **Review của sinh viên:** Tôi đối chiếu nhận xét với workspace lúc bắt đầu và lựa chọn từ HW02: FR-01, FR-09, FR-17 đúng là ba chức năng đã chọn; phần automation khi đó còn TODO và thiếu một số cấu hình cần cho việc chạy test. Cảnh báo về dữ liệu dùng chung khi chạy song song phù hợp với cách các test tạo dữ liệu trên cùng SUT. Nhận xét này giúp xác định việc cần làm tiếp theo, nhưng chỉ mô tả trạng thái ban đầu của workspace.
- **Kết quả cuối / bằng chứng:** Chỉ có câu trả lời trong chat.

## Tương tác 003

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~19:50 +07:00
- **Nhiệm vụ:** Quyết định về repo
- **Prompt nguyên văn:**

```text
à khaon đối với bài tập này có cần tạo 1 repo rineg ko
```

- **Kết quả AI:** Cần một repo public riêng; không fork SUT (lẫn lịch sử commit của người khác, Issues trên fork mặc định bị tắt).
- **Review của sinh viên:** Sinh viên tạo repo HW04-AI-Automation và quyết định bug Issues sẽ tạo trên repo nhóm nguyenanhtuan2702/eshop-sut.
- **Kết quả cuối / bằng chứng:** Remote `origin` → https://github.com/nguyenanhtuan2702/HW04-AI-Automation

## Tương tác 004

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~20:00 +07:00
- **Nhiệm vụ:** Clone và phân tích SUT cho FR-01, FR-09, FR-17; cài Playwright
- **Prompt nguyên văn:**

```text
https://github.com/nguyenanhtuan2702/HW04-AI-Automation đây là repo mới tạo nhưng bạn phải nhớ là phần git issues không biết bài này có yêu cầu tạo git issue ko nếu có thì bạn phải push phần git issue lên repo của nhóm là https://github.com/nguyenanhtuan2702/eshop-sut nhớ rõ chưa nếu rõ thì làm tiếp đi
```

- **Kết quả AI:** Clone SUT gốc (`85af3ba`), so sánh với fork của nhóm (chỉ khác `node_modules` và 1 dòng mobile), đọc code backend/frontend, ghi phân tích nghi vấn lỗi vào `FEATURE_SELECTION.md`, cài Playwright 1.65.2 cùng 3 trình duyệt. Sau prompt tiếp theo "Commit và push", tạo và push commit `e432d7e`.
- **Review của sinh viên:** Tôi đã xem `FEATURE_SELECTION.md` và phần phân tích mã nguồn SUT. Các quan sát cụ thể giúp định hướng test, và Claude đã ghi chúng là nghi vấn cần kiểm chứng thay vì khẳng định ngay là bug — cách diễn giải này phù hợp. Việc clone đúng phiên bản SUT và chuẩn bị Playwright cũng tạo nền tảng cho kiểm thử. Tuy nhiên, đọc mã nguồn chỉ là bước tìm giả thuyết; kết luận lỗi vẫn cần dựa trên test có kết quả tái hiện được.
- **Kết quả cuối / bằng chứng:** `docs/FEATURE_SELECTION.md`, commit `e432d7e`

## Tương tác 005

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~20:05 +07:00
- **Nhiệm vụ:** Kiểm tra file `.env` (không in mật khẩu)
- **Prompt nguyên văn:**

```text
sao tui thấy file .env vây
```

```text
Tui ddienejf xong env kiemer tra
```

- **Kết quả AI:** Giải thích file trên GitHub là `.env.example` (mẫu, mật khẩu để trống) và `.env` thật bị Git bỏ qua. Khi kiểm tra: `.env` nằm đúng `automation/`, MSSV và mật khẩu admin đúng, `TEST_USER_PASSWORD` không khớp dữ liệu seed; lệnh `Copy-Item` trong terminal lỗi vì chạy sai thư mục.
- **Review của sinh viên:** Sinh viên tự sửa lại `TEST_USER_PASSWORD`.
- **Kết quả cuối / bằng chứng:** Không có file thay đổi trên repo.

## Tương tác 006

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 20:00–20:20 +07:00
- **Nhiệm vụ:** FR-01 — thiết kế test, sinh script, chạy trên 3 trình duyệt, review, soạn nháp bug
- **Prompt nguyên văn:**

```text
Tui suawr lun roiof lamf phanaf tiepes theo ddi
```

- **Kết quả AI (theo từng bước):**
  1. Khởi động backend, web người dùng và web admin; mở /register trên trình duyệt để xác nhận DOM thật (nhãn không gắn với input, hộp lỗi không có role) và thử tay xác nhận `Valid@123` bị từ chối.
  2. Thiết kế 15 case (phân vùng tương đương, giá trị biên, đoán lỗi, chuyển trạng thái, cô lập lỗi) trong `test-data/pool-a.json` và `TEST_CASE_MATRIX.md`.
  3. Sinh `pages/RegisterPage.js`, `pages/LoginPage.js`, `utils/unique.js`, `tests/pool-a.spec.js` (data-driven, 5 kiểu assertion).
  4. Chạy `npm run test:pool-a` trên Chromium/Firefox/WebKit: 45 lượt, 18 pass, 27 fail (9 case × 3 trình duyệt).
  5. Chạy lại riêng Chromium với line reporter để đọc lý do từng lỗi, kiểm tra database qua `GET /api/admin/users`, soạn nháp BUG-FR01-01…05.
- **AI tự review / AI tự sửa:** xem `MAIN_REPORT.md` §6 (FR-01).
- **Review của sinh viên:** Đã đối chiếu test với dữ liệu, giao diện và báo cáo; nội dung đầy đủ trong `MAIN_REPORT.md` §6 (FR-01), xem thêm Tương tác 008. Chưa quyết định bug nào sẽ tạo issue.
- **Kết quả cuối / bằng chứng:** `automation/reports/pool-a-2026-12-08T13-11-12.497Z` (tiêu đề "Run by: 23120184 | 2026-12-08T13:11:16.327Z"), `docs/BUG_REPORTS.md`, `docs/evidence/fr01/`; commit `2d6e7bb` (sau prompt "Commit và push").

## Tương tác 007

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~20:40 +07:00
- **Nhiệm vụ:** Chuyển toàn bộ tài liệu Markdown của HW04 sang tiếng Việt (không đụng tới SUT)
- **Prompt nguyên văn:**

```text
Bạn chuẩn hoán các tài liệu các file md của phần hw04 thành tiếng việt cho đonhof bộ đi không cần chuyển hoá SUT để tui đọc cho dễ
```

- **Kết quả AI:** Dịch README, các README trong `automation/` và `agent-skill/`, `SKILL.md` và mọi file trong `docs/`. Giữ nguyên mã lệnh, đường dẫn, mã test, regex và prompt gốc. Tên test trong JSON và báo cáo HTML vẫn giữ tiếng Anh.
- **Review của sinh viên:** Các tài liệu Markdown tiếng Việt tôi đã đọc dễ theo dõi hơn; việc giữ nguyên lệnh, đường dẫn, mã test, regex và prompt giúp vẫn tra cứu được nội dung kỹ thuật. Khi cần diễn giải chính xác yêu cầu chấm điểm, tôi vẫn đối chiếu với đề gốc để tránh nhầm giữa bản dịch và câu chữ đặc tả.
- **Kết quả cuối / bằng chứng:** Các file `.md` trong repo.

## Tương tác 008

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~21:00 +07:00
- **Nhiệm vụ:** Nhận xét bản review FR-01 do sinh viên viết, rồi ghi vào báo cáo chính
- **Prompt nguyên văn:**

```text
Tôi đã đối chiếu các test FR-01 với dữ liệu JSON, giao diện đăng ký và báo cáo chạy. Cách tách dữ liệu khỏi script và tạo email riêng theo lần chạy giúp các trình duyệt không đụng dữ liệu nhau. Tôi cũng xác nhận locator theo hàng form là cần thiết vì nhãn hiện không liên kết trực tiếp với input; locator hộp lỗi dựa trên class CSS vẫn có thể dễ vỡ.

Tôi nhận thấy A-04 đến A-08 chưa cô lập tốt từng điều kiện: nhiều mật khẩu cùng thiếu dấu cách hoặc chứa ký tự mà regex hiện tại không nhận. Vì giao diện chỉ trả một thông báo lỗi chung, các case này có thể pass do vi phạm điều kiện khác với điều kiện mà test định kiểm tra. A-08 và A-09 cũng gần như kiểm tra cùng tình huống. Tôi cần chỉnh dữ liệu và assertion để kết quả chỉ ra rõ hơn điều kiện đang được kiểm tra.

Báo cáo chạy hiện tại ghi 18 pass và 27 fail trên ba trình duyệt. A-12/A-13 bị lỗi kiểm tra mật khẩu trước khi tới phần email; A-14/A-15 dùng mật khẩu mà giao diện hiện tại chấp nhận nhưng đặc tả không cho phép. Vì vậy, tôi không xem A-12/A-13 là bằng chứng độc lập cho lỗi email, và sẽ thay dữ liệu A-14/A-15 khi có thể kiểm tra lại bằng mật khẩu hợp lệ theo đặc tả. Tôi cũng sẽ cập nhật kết quả sau khi chỉnh test; hiện chưa coi phần review và kiểm thử là hoàn tất.

 bạn xem thử những phần tui kiểm có ổn không dc thì ghi vô phần human revwi trong main report
```

```text
Ghi bản đã chỉnh
```

- **Kết quả AI:** Xác nhận các điểm đúng (tách dữ liệu, email riêng, locator theo hàng form, hộp lỗi dễ vỡ, số liệu 18/27, A-12/A-13 bị che). Đề xuất chỉnh 3 điểm: (1) dữ liệu A-04–A-08 đã vi phạm đúng một quy tắc mỗi case theo đặc tả, nguyên nhân không phân biệt được là case đối chứng A-01 đang fail; (2) A-08 và A-09 không trùng — chỉ khác dấu cách và A-09 làm lộ BUG-FR01-02; (3) A-14/A-15 vẫn là bằng chứng hợp lệ vì tài khoản đã được lưu trong database. Đưa ra bản review đã chỉnh.
- **Review của sinh viên:** Sinh viên chọn ghi bản đã chỉnh.
- **Kết quả cuối / bằng chứng:** `docs/MAIN_REPORT.md` §6, mục "Review của sinh viên" của FR-01.

## Tương tác 009

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~21:10–21:35 +07:00
- **Nhiệm vụ:** FR-09 — khảo sát, thiết kế test, sinh script, chạy trên 3 trình duyệt, kiểm chứng lỗi, soạn nháp bug
- **Prompt nguyên văn:**

```text
Làm FR-09
```

- **Kết quả AI (theo từng bước):**
  1. Đọc `AuthContext`, `Cart.jsx`, `Checkout.jsx`, API `apply-coupon`/`coupon-usage`/`my-orders`. Phát hiện giỏ hàng chặn khách ở nút thanh toán nhưng API áp mã không kiểm tra đăng nhập.
  2. Thử tay trên trình duyệt với một user tạm: SAVE10 trên 500.000 cho "Tiết kiệm: -4,500,000 ₫", "Thành tiền: 5,000,000 ₫"; ghi nhận định dạng số theo locale.
  3. Thiết kế 18 case (phân vùng tương đương, giá trị biên trên tổng tiền và số lượt dùng, chuyển trạng thái, đoán lỗi, kiểm tra end-to-end qua API) trong `test-data/pool-b.json` và `TEST_CASE_MATRIX.md`.
  4. Sinh `pages/ShopPages.js`, `utils/money.js`, `tests/pool-b.spec.js` (6 kiểu assertion; mỗi test tạo user riêng qua API).
  5. Chạy thử riêng Chromium, sửa locator và cách báo lỗi (xem `MAIN_REPORT.md` §6 FR-09, R2–R4); khởi động lại backend rồi chạy chính thức `npm run test:pool-b`: 54 lượt, 42 pass, 12 fail (4 case × 3 trình duyệt).
  6. Đọc lý do từng lỗi, gọi lại API không token bằng curl, soạn nháp BUG-FR09-01…03.
- **AI tự review / AI tự sửa:** xem `MAIN_REPORT.md` §6 (FR-09).
- **Review của sinh viên:** Đã đối chiếu test với dữ liệu, luồng checkout, API và báo cáo; nội dung đầy đủ trong `MAIN_REPORT.md` §6 (FR-09), xem thêm Tương tác 010. Chưa quyết định bug nào sẽ tạo issue.
- **Kết quả cuối / bằng chứng:** `automation/reports/pool-b-2026-12-08T14-26-23.229Z` (tiêu đề "Run by: 23120184 | 2026-12-08T14:26:26.364Z"), `docs/BUG_REPORTS.md`, `docs/evidence/fr09/`

## Tương tác 010

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~21:45 +07:00
- **Nhiệm vụ:** Nhận xét bản review FR-09 do sinh viên viết, rồi ghi vào báo cáo chính
- **Prompt nguyên văn:**

```text
Review của sinh viên: Tôi đã đối chiếu bộ test FR-09 với dữ liệu JSON, luồng checkout, API áp coupon và báo cáo ba trình duyệt. Tôi đồng ý với các chỉnh sửa của Claude: so sánh số tiền dưới dạng số để tránh lệ thuộc định dạng theo locale; dùng locator chính xác hơn cho tiêu đề giỏ hàng và ô tổng tiền; tạo user riêng cho từng test để lượt dùng coupon không chồng lấn; dùng coupon cố định để kiểm tra biên mức tối thiểu; và kiểm tra riêng cổng đăng nhập trên giao diện lẫn API.

Báo cáo hiện tại ghi 42 pass và 12 fail trên 54 lượt chạy, với kết quả giống nhau ở Chromium, Firefox và WebKit. Các lỗi B-01, B-04/B-05 và B-18 khớp với hành vi SUT được ghi nhận: công thức coupon phần trăm sai, coupon bị từ chối tại đúng ngưỡng tối thiểu, và API vẫn áp coupon khi không có JWT.

Tôi cũng lưu ý B-11/B-12 là kiểm tra thăm dò cách giao diện viết hoa và loại khoảng trắng; đặc tả chưa quy định rõ hai hành vi này. Các test biên nhập tổng tiền trực tiếp vào ô có thể sửa, nên chúng kiểm tra xử lý coupon với số tiền được gửi từ giao diện chứ chưa chứng minh tổng giỏ hàng thực được tính đúng. Coupon bị vô hiệu hóa và biên hết hạn đúng ngày chưa được tự động hóa vì cần tạo dữ liệu qua chức năng quản lý coupon. Tôi xem bộ test là nền tảng phù hợp, đồng thời sẽ giữ rõ các giả định và giới hạn này khi diễn giải kết quả.

 bạn thấy tui nhận xét ổn ko
```

```text
Ghi bản đã chỉnh
```

- **Kết quả AI:** Xác nhận các điểm đúng (đồng ý 5 chỗ sửa, số liệu 42/12/54, B-01/B-04/B-05/B-18 khớp bug, B-11/B-12 là thăm dò, giới hạn của ô tổng tiền sửa tay). Đề xuất 1 chỗ sửa: coupon bị vô hiệu không tạo được qua FR-17 vì form và API không có `is_active` (chỉ biên hết hạn đúng ngày là làm được qua FR-17). Đề xuất thêm 1 câu: case đối chứng B-02/B-03 pass nên các case bị từ chối có kết luận rõ ràng, khác FR-01. Đưa ra bản review đã chỉnh.
- **Review của sinh viên:** Sinh viên chọn ghi bản đã chỉnh.
- **Kết quả cuối / bằng chứng:** `docs/MAIN_REPORT.md` §6, mục "Review của sinh viên" của FR-09.

## Tương tác 011

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~21:50–22:15 +07:00
- **Nhiệm vụ:** Thiết kế, viết script, chạy và báo cáo FR-17 Quản lý mã giảm giá (Pool C)
- **Prompt nguyên văn:**

```text
Làm FR-17
```

```text
tui đã đóng hãy chạy lại
```

- **Kết quả AI:**
  - Đọc `frontend-admin/src/App.jsx` và route `POST /api/admin/coupons` (`backend/server.js`), viết 16 case trong `automation/test-data/pool-c.json`, page object `automation/pages/AdminCouponPage.js` và script `automation/tests/pool-c.spec.js`. Tài khoản admin lấy từ `.env`, đăng nhập bằng `fetch` ngoài trình duyệt để mật khẩu không vào trace.
  - Chạy thử Chromium: 10 pass, 6 fail. Gọi lại API để xác nhận 6 lỗi là bug thật (`docs/evidence/fr17/C-08_C-16_api-verification.txt`).
  - Lần chạy 3 trình duyệt đầu tiên báo 33 fail, phần lớn là timeout. AI đọc trace (bước mở trang mất 35 s) và thấy CPU ở mức 100% do một ứng dụng khác, nên báo cho sinh viên thay vì tăng timeout. Báo cáo của lần chạy đó đã bị xoá, không dùng làm kết quả.
  - Sau khi sinh viên tắt ứng dụng: khởi động lại backend và chạy lại, được 30 pass / 18 fail, 0 timeout, giống nhau ở 3 trình duyệt.
  - Viết 5 bug nháp BUG-FR17-01..05, bảng AI tự review R1–R8 và cập nhật ma trận test case.
- **Review của sinh viên:** Đã đối chiếu script, dữ liệu, giao diện, API và báo cáo; nội dung đầy đủ trong `MAIN_REPORT.md` §6 (FR-17), xem thêm Tương tác 013. Chưa tạo issue nào.
- **Kết quả cuối / bằng chứng:** `automation/reports/pool-c-2026-12-08T15-07-04.900Z` (tiêu đề `Run by: 23120184 | 2026-12-08T15:07:08.475Z`), `docs/evidence/fr17/`, `docs/BUG_REPORTS.md`, `docs/MAIN_REPORT.md` §6–§7.

## Tương tác 012

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~22:15–22:40 +07:00
- **Nhiệm vụ:** Hỏi về quy định commit có ý nghĩa, rồi thực hiện 5 chỉnh sửa test thật, mỗi chỉnh sửa một commit
- **Prompt nguyên văn:**

```text
cô có bắt buộc các commit phải có ý nghĩa không ?
```

```text
Những việc sau đều là chỉnh sửa thật, mỗi việc đủ cho một commit commit cho tôi đi
```

- **Kết quả AI:**
  - Trích mục 12 của đề: lịch sử commit phải "meaningful", ít nhất 8 commit có sửa file `.spec.js`. Đề xuất 5 chỉnh sửa dựa trên các chỗ thiếu đã ghi trong review.
  - `a1c890c` tách các hàm gọi API dùng chung ra `utils/api.js`. Đã kiểm tra kết quả FR-09/FR-17 trên Chromium không đổi.
  - `e9513a8` thêm B-19/B-20 (biên ngày hết hạn).
  - `0cc087f` thêm C-17/C-18 (biên phần trăm 100/101). Commit này chỉ sửa JSON, không sửa `.spec.js`.
  - `affd625` thêm C-19 (user thường xoá mã) cùng outcome mới trong spec.
  - `5ee9eb6` thêm A-16–A-19 (tách lỗi mật khẩu) và chú thích "chưa kết luận" cho A-04–A-08.
  - Mỗi thay đổi được chạy trên 3 trình duyệt trước khi commit. Sau đó khởi động lại backend và chạy chính thức cả 3 pool: FR-01 57 lượt (30/27), FR-09 60 lượt (48/12), FR-17 57 lượt (33/24), 0 timeout, 0 flaky.
  - Thêm BUG-FR17-06 và mở rộng BUG-FR17-05 sang thao tác xoá.
- **Review của sinh viên:** Các bổ sung B-19/B-20 giúp kiểm tra biên ngày hết hạn; C-19 mở rộng kiểm tra quyền sang thao tác xoá; và việc ghi chú các kết quả phụ thuộc vào case đối chứng giúp báo cáo thận trọng hơn. Tuy nhiên, A-16–A-19 chưa chứng minh riêng từng quy tắc của đặc tả như phần kết quả AI nêu: cả bốn mật khẩu đều dùng dấu cách thay cho một ký tự đặc biệt được cho phép, nên ngoài quy tắc đang kiểm tra chúng còn vi phạm quy tắc ký tự đặc biệt. Kết quả pass chỉ cho thấy các giá trị đó bị từ chối, chưa cô lập được lý do từ chối theo đặc tả. C-18/BUG-FR17-06 cũng nên được trình bày là kiểm tra theo giới hạn suy ra, vì đặc tả chỉ yêu cầu giá trị giảm dương và không ghi mức trần 100%. Tôi cũng lưu ý commit `0cc087f` chỉ đổi JSON nên không được tính vào yêu cầu tối thiểu 8 commit có sửa script test; cần kiểm tra số commit thực sự đủ điều kiện trong lịch sử cuối.
- **Kết quả cuối / bằng chứng:** 5 commit nêu trên; báo cáo `automation/reports/pool-a-2026-12-08T15-26-50.654Z`, `pool-b-2026-12-08T15-29-35.337Z`, `pool-c-2026-12-08T15-32-54.655Z`; `docs/evidence/fr17/admin-list-C-18-percent-101.jpg`, `docs/evidence/fr17/C-19_delete-with-user-token.txt`.

## Tương tác 013

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~22:45 +07:00
- **Nhiệm vụ:** Nhận xét bản review FR-17 do sinh viên viết, rồi ghi vào báo cáo chính
- **Prompt nguyên văn:**

```text
**Review của sinh viên:** Tôi đã đối chiếu 16 case FR-17 với dữ liệu JSON, giao diện quản trị, API coupon và báo cáo ba trình duyệt. Tôi đồng ý với cách Claude tách test giao diện khỏi test API: C-11 kiểm tra form chặn số lượt dùng bằng 0, còn C-14 kiểm tra trực tiếp API; C-17? [xóa dòng này nếu không có trong bộ test] C-16 dùng token user thường để kiểm tra quyền tạo coupon. Các assertion chờ phản hồi API, kiểm tra trạng thái lưu trong database và kiểm tra validation của form giúp phân biệt lỗi giao diện với lỗi phía server.

Báo cáo cuối ghi 30 pass và 18 fail trên 48 lượt chạy, với kết quả giống nhau ở Chromium, Firefox và WebKit. Các lỗi ở C-08/09, C-10, C-15 và C-16 phù hợp với phản hồi API và dữ liệu đã lưu. Riêng C-14, API trả thành công nhưng chuyển giá trị 0 thành 1; tôi xem đây là vấn đề validation/feedback cần diễn giải theo đúng yêu cầu, vì dữ liệu cuối cùng vẫn thỏa điều kiện giá trị tối thiểu là 1.

Tôi cũng ghi nhận phần Update chưa kiểm tra được vì SUT không có giao diện hay API sửa coupon; chưa có case cho phần trăm lớn hơn 100 và xóa coupon bằng token user thường. Một số locator dựa vào placeholder và tiêu đề nên có thể hỏng nếu chữ trên giao diện thay đổi. Các coupon tạo trong lần chạy vẫn nằm trong database cho tới khi backend được khởi động lại. Tôi xem bộ test là nền tảng tốt, đồng thời giữ rõ những giới hạn và giả định này khi kết luận.

 Tui có nhận xét sau ở FR17 bạn tháy đúng không
```

```text
oke ổn á
```

- **Kết quả AI:** Xác nhận các ý đúng: tách test giao diện và API, cách hiểu C-14 là bug mức thấp, chưa test được Update, locator dễ vỡ, dữ liệu test còn trong DB. Chỉ ra 4 chỗ cần sửa: còn sót dòng ghi chú mẫu "C-17? [...]"; số case và số liệu thuộc lần chạy cũ (16 case, 30/18/48 thay vì 19 case, 33/24/57); câu "chưa có case cho phần trăm > 100 và xoá bằng token user thường" đã lỗi thời vì đã có C-17–C-19; dữ liệu được kiểm tra qua API danh sách coupon chứ không đọc thẳng database. Đưa ra bản review đã chỉnh, có thêm ghi chú C-18 dựa trên quy tắc suy ra.
- **Review của sinh viên:** Sinh viên đồng ý với bản đã chỉnh ("oke ổn á").
- **Kết quả cuối / bằng chứng:** `docs/MAIN_REPORT.md` §6, mục "Review của sinh viên" của FR-17.

## Tương tác 014

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~22:50–23:00 +07:00
- **Nhiệm vụ:** Đánh giá bảng nhận xét sinh viên tham khảo cho FR-01/09/17, rồi làm commit spec thứ 8 từ điểm còn thiếu
- **Prompt nguyên văn:**

```text
Feature	Đánh giá và điều nên xem lại
FR‑01	Giữ cách diễn giải bạn đã chỉnh: A‑04–A‑08 mỗi case vi phạm một quy tắc đặc tả, nhưng A‑01 đối chứng đang fail nên các pass chưa chứng minh được từng quy tắc. A‑08/A‑09 là cặp phân biệt có dấu cách/không dấu cách; A‑12/A‑13 bị lỗi mật khẩu che, còn A‑14/A‑15 là probe chẩn đoán email. Không cần viết lại cả bộ. D:\HW04-AI-Starter\automation\tests\pool-a.spec.js
FR‑09	Bộ case và các lỗi công thức, ngưỡng, quyền API có cơ sở. Ghi rõ B‑11/B‑12 là kiểm tra thăm dò vì đặc tả chưa yêu cầu chuẩn hóa chữ hoa/khoảng trắng; các test biên sửa tổng tiền trực tiếp nên không xác minh cách tính tổng giỏ hàng thật. Ghi chú về biên hết hạn trong report cũng nên xem lại, vì nay FR‑17 có thể tạo coupon với ngày hết hạn tùy ý. D:\HW04-AI-Starter\automation\tests\pool-b.spec.js D:\HW04-AI-Starter\docs\MAIN_REPORT.md
FR‑17	API validation và quyền admin được kiểm tra tốt. Riêng C‑14: API đổi max_uses_per_user: 0 thành 1; vì giá trị lưu vẫn đạt điều kiện >= 1, hãy cân nhắc xem đây là bug hay vấn đề phản hồi/chuẩn hóa, trừ khi yêu cầu quy định rõ phải trả lỗi. Nếu muốn kiểm tra quyền đầy đủ hơn, có thể thêm test user thường gọi API xóa coupon; hiện mới có test tạo. D:\HW04-AI-Starter\automation\tests\pool-c.spec.js D:\HW04-AI-Starter\eshop-sut\backend\server.js D:\HW04-AI-Starter\docs\BUG_REPORTS.md

 đây là phần tui có tham khảo từ code bạn thấy ổn không nên triển khia để làm phần commit còn lại
```

```text
làm đi
```

- **Kết quả AI:**
  - Đối chiếu từng điểm với trạng thái repo. Phần lớn đã được làm ở các commit trước: A-16–A-19, B-19/B-20, C-19, và cách hiểu C-14 trong review FR-17.
  - Chỉ còn ý FR-09 "B-11/B-12 là thăm dò" và "test biên không kiểm tra tổng giỏ thật" là chưa có trong test.
  - Thêm B-21: 2 sản phẩm, tổng tạm tính = tổng các dòng, ô tổng ở Checkout = tổng tạm tính, áp BIGBUY trên số đó.
  - Thêm chú thích "edited total" và "exploratory" vào báo cáo HTML.
  - Lần chạy thử đầu: B-21 và B-12 timeout ở Firefox. Trace cho thấy riêng việc mở trình duyệt và tạo trang đã mất 12–20 s; chạy riêng thì pass trong 13 s.
  - Lần chạy chính thức 15:53Z có 5 timeout ở Firefox (B-02, B-03, B-06, B-11, B-17), không phải bug; báo cáo bị xoá. Chạy lại sau khi khởi động lại backend (15:58Z): 63 lượt, 51 pass, 12 fail (4 bug cũ ×3), 0 timeout.
- **Review của sinh viên:** Sinh viên đồng ý triển khai ("làm đi").
- **Kết quả cuối / bằng chứng:** `automation/tests/pool-b.spec.js`, `automation/pages/ShopPages.js`, `automation/test-data/pool-b.json`, báo cáo `automation/reports/pool-b-2026-12-08T15-57-57.710Z`.

## Tương tác 015

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 ~23:10–23:25 +07:00
- **Nhiệm vụ:** Tạo GitHub Issue cho các bug đã xác nhận trên repo nhóm eshop-sut
- **Prompt nguyên văn:**

```text
Tui cần bạn tạo git issue và push lên repo https://github.com/nguyenanhtuan2702/eshop-sut lưu ý chỉ push phần issue không push cái gì bậy bạ khác BUG-FR17-06 thì bạn quyết định có tạo issue hay không. tạo lun đi và cho tui biết đã hết phâng human review rồi phải khog
```

- **Kết quả AI:**
  - Sinh nội dung issue từ từng mục trong `docs/BUG_REPORTS.md`, theo mẫu các issue cũ của repo (`[HW06][BUG-…]`, nhãn `bug`).
  - Ảnh được nhúng bằng link `raw.githubusercontent.com` tới repo HW04-AI-Automation, cố định ở commit `d79a8f5`. Đã kiểm tra cả 30 link đều trả HTTP 200 trước khi tạo.
  - Tạo 14 issue #216–#229 bằng `gh issue create`. Mạng bị ngắt một lần ở BUG-FR17-01; AI kiểm tra danh sách issue để chắc chắn chưa có bản trùng rồi mới tạo lại.
  - BUG-FR17-06: AI quyết định tạo, vì theo công thức FR-09 (`total × value / 100`) giá trị > 100 làm thành tiền âm; issue ghi rõ đây là quy tắc suy ra.
  - Đã kiểm tra repo eshop-sut không có commit mới (commit cuối vẫn là 2026-11-09) và ảnh trong issue hiển thị được.
- **Review của sinh viên:** Sinh viên giao cho AI quyết định về BUG-FR17-06 và yêu cầu chỉ tạo issue, không đẩy gì khác lên eshop-sut.
- **Kết quả cuối / bằng chứng:** https://github.com/nguyenanhtuan2702/eshop-sut/issues/216 đến /229; `docs/BUG_REPORTS.md`, `docs/MAIN_REPORT.md` §8, `docs/evidence/issues/`.

## Tương tác 016

- **Công cụ AI:** Claude Code, Claude Opus 5.5
- **Ngày giờ:** 2026-12-08 tối, +07:00
- **Nhiệm vụ:** Viết Agent Skill hoàn chỉnh và chuẩn bị prompt cùng kịch bản cho video demo skill
- **Prompt nguyên văn:**

```text
Viết file skill agent và promt để mai quay luôn1 thể
```

- **Kết quả AI:**
  - Viết lại bản nháp `agent-skill/SKILL.md` thành skill `agent-skill/playwright-feature-automation/`, gồm:
    - `SKILL.md`: 7 bước, 4 điểm dừng để người duyệt;
    - `references/pitfalls.md`: 19 lỗi thật rút ra từ FR-01, FR-09, FR-17;
    - `references/evidence.md`: phân loại test fail, mẫu bug report, quy tắc tạo issue;
    - `templates/`: khung file spec và khung file dữ liệu JSON.
  - Mở rộng `automation/scripts/run-pool.mjs` để chạy được mọi `tests/<slug>.spec.js`, lấy base URL từ trường `baseUrl` của file dữ liệu. Thêm script `npm run test:feature`. Đã kiểm tra các nhánh báo lỗi và việc chọn base URL cho pool-a/b/c; chưa chạy lại cả bộ test qua runner mới vì server đang tắt.
  - Viết prompt và kịch bản quay video demo skill trên FR-05 (chỉ giữ ở máy, không đưa lên repo). Không viết trước test FR-05, để demo là thật.
- **Review của sinh viên:** Tôi dùng skill này trên FR-05 khi quay video demo Agent Skill (2026-12-09). Tôi theo dõi từng điểm dừng của skill: xem bảng quy tắc và nghi vấn khi khảo sát, duyệt danh sách 21 case và các giả định còn mở, rồi xem phần tự review R1–R8 sau lần chạy thử. Các chỗ sửa như bỏ dấu nháy khỏi payload XSS ở F05-11 hay đếm phần tử một lần sau khi đã đồng bộ đều có lý do và có lần chạy kiểm chứng. Lần chạy 3 trình duyệt có 2 lượt timeout do máy đang chạy OBS; tôi chấp nhận ghi đó là lỗi môi trường và không chạy lại, vì FR-05 chỉ dùng để demo skill, không thuộc 3 chức năng chấm. Chi tiết ở `docs/skill-demo/FR-05.md`.
- **Kết quả cuối / bằng chứng:** `agent-skill/`, `automation/scripts/run-pool.mjs`, `automation/package.json`; video demo Agent Skill FR-05: [YouTube](https://www.youtube.com/watch?v=VEC0m5KPpBc).

## Tương tác 017

- **Công cụ AI:** Claude Code (ứng dụng desktop), mô hình Claude Opus 5.5
- **Ngày giờ:** 2026-12-09 tối, +07:00
- **Nhiệm vụ:** Kiểm tra repo trước khi nộp và dọn các chỗ còn thiếu
- **Prompt nguyên văn:**

```text
Kiểm tra repo hiện tại đã sạch và chuẩn bị nộp dc chưa theo như đề
```

```text
Sửa hết luôn
```

- **Kết quả AI:**
  - Đối chiếu repo với mục 6–15 của đề. Phát hiện: `GIT_COMMIT_LOG.txt` chưa có log thật; AI_AUDIT_LOG còn mục mẫu TODO; AI_CRITIQUE và MAIN_REPORT còn câu hướng dẫn của template; README thiếu bảng tự đánh giá và tóm tắt test; chưa có bản PDF; nhiều thay đổi chưa commit; `automation/README.md` trỏ tới file đã xoá.
  - Sửa các điểm trên: xoá phần template, thêm bảng tự đánh giá và tóm tắt test vào README, cập nhật danh sách báo cáo, xuất PDF cho báo cáo chính, AI Critique và AI Audit, commit/push và xuất git log thật.
- **Review của sinh viên:** Tôi đọc danh sách thiếu sót AI đưa ra, đối chiếu với mục 14 của đề và đồng ý sửa hết. Tôi giữ điểm tự đánh giá 95. Tôi quyết định không chạy lại FR-05 và không bổ sung prompt của phiên FR-05 vào log, vì đó chỉ là phần demo skill và prompt đã hiện trong video. Phần review của mục 016 và 017 do tôi nhờ AI ghi lại theo những gì tôi đã làm và đã quyết định, sau đó tôi đọc lại.
- **Kết quả cuối / bằng chứng:** commit dọn tài liệu trên `main`, `docs/pdf/`, `docs/GIT_COMMIT_LOG.txt`.
