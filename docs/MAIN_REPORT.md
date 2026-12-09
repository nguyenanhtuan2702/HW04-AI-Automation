# HW04-AI — Báo cáo kiểm thử tự động

**MSSV:** 23120184  
**Họ tên:** Nguyễn Anh Tuấn  
**Môn học:** Kiểm thử phần mềm  
**SUT:** EShop — https://github.com/ttbhanh/eshop-sut  
**Công cụ tự động hoá:** Playwright (JavaScript)  
**Trình duyệt:** Chromium, Firefox, WebKit

## 1. Giới thiệu và phạm vi

EShop là ứng dụng thương mại điện tử gồm giao diện người mua, giao diện quản trị và backend API. Mục tiêu của bài là thiết kế, tự động hoá và review test cho ba chức năng đã chọn ở HW02, sau đó chạy chúng trên Chromium, Firefox và WebKit. Phạm vi gồm đăng ký tài khoản (FR-01), áp dụng mã giảm giá (FR-09) và quản lý mã giảm giá (FR-17). Đây là kiểm thử hộp đen trên SUT ở commit `85af3ba`; workspace này kiểm tra và ghi nhận lỗi, không sửa mã nguồn SUT.

## 2. Lựa chọn chức năng

Ba lựa chọn giống HW02, mỗi Pool có một chức năng. FR-01 bao phủ form đăng ký và kiểm tra dữ liệu tài khoản; FR-09 bao phủ luồng checkout và điều kiện áp coupon; FR-17 bao phủ thao tác quản trị coupon qua giao diện và API. Các chức năng này cho phép kiểm tra cả hành vi giao diện lẫn quy tắc phía server. Chi tiết lựa chọn và các giả thuyết ban đầu được ghi trong `FEATURE_SELECTION.md`.

## 3. Thiết kế test

Thiết kế hiện có 59 case: FR-01 gồm 3 positive, 12 negative và 4 edge; FR-09 gồm 5 positive, 9 negative và 7 edge; FR-17 gồm 5 positive, 12 negative và 2 edge. Mỗi chức năng có ít nhất 12 case, dùng phân hoạch tương đương, phân tích giá trị biên, chuyển trạng thái và kiểm tra lỗi/quyền truy cập. Danh sách, điều kiện trước, dữ liệu, kết quả mong đợi và trạng thái tự động hoá nằm trong `TEST_CASE_MATRIX.md`.

Dữ liệu được tách khỏi script trong `automation/test-data/pool-*.json`; placeholder `{uid}` giúp email và coupon không trùng giữa các lần chạy song song. Bộ test dùng nhiều kiểu assertion: kiểm tra URL và nội dung/hiển thị phần tử, đếm phần tử và request, kiểm tra thuộc tính `validity`, chờ mã HTTP của API và đối chiếu dữ liệu được lưu. Các case không thể biểu diễn qua form gọi API mà giao diện sử dụng để kiểm tra riêng validation hoặc phân quyền.

## 4. Kiến trúc automation

Automation viết bằng JavaScript với Playwright. `automation/playwright.config.js` khai báo ba browser project, base URL, timeout, reporter HTML và metadata gồm MSSV cùng thời điểm ISO; ảnh chụp, trace và video chỉ được giữ khi test fail. Ba file `automation/tests/pool-*.spec.js` đọc dữ liệu JSON tương ứng theo kiểu data-driven. Page Object trong `automation/pages/` gom thao tác giao diện; các helper trong `automation/utils/` xử lý dữ liệu duy nhất, tiền, ngày và lời gọi API. Test dùng locator theo role/placeholder hoặc theo vùng form khi SUT không gắn label với input. Những thao tác bất đồng bộ chờ trạng thái giao diện hoặc response thực tế trước assertion để hạn chế pass giả.

## 5. Quy trình sinh script có AI hỗ trợ

Quy trình được ghi theo từng tương tác trong `AI_AUDIT_LOG.md`: đối chiếu yêu cầu và lựa chọn chức năng, khảo sát SUT, tạo dữ liệu và test, chạy thử, đọc kết quả rồi review và chỉnh script. Tôi dùng AI để tạo bản nháp và hỗ trợ phân tích; quyết định về expected result, sửa đổi và kết luận bug được đối chiếu với đặc tả, mã nguồn, giao diện, API, database hoặc báo cáo chạy. Các ví dụ cụ thể về locator, assertion và test bị che được trình bày ở phần 6. Lịch sử hiện có ít nhất 8 commit sửa file test, xem `GIT_COMMIT_LOG.txt`.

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

**Review của sinh viên:**

Tôi đã đối chiếu các test FR-01 với dữ liệu JSON, giao diện đăng ký và báo cáo chạy. Cách tách dữ liệu khỏi script và tạo email riêng theo lần chạy giúp các trình duyệt không đụng dữ liệu nhau. Tôi cũng xác nhận locator theo hàng form là cần thiết vì nhãn hiện không liên kết trực tiếp với input; locator hộp lỗi dựa trên class CSS vẫn có thể dễ vỡ.

Với A-04 đến A-08, mỗi mật khẩu chỉ vi phạm đúng một quy tắc của đặc tả, nhưng đồng thời cũng thiếu dấu cách hoặc chứa ký tự mà regex hiện tại không nhận. Vì case đối chứng A-01 (mật khẩu hợp lệ) đang bị từ chối và giao diện chỉ trả một thông báo lỗi chung, việc A-04–A-08 pass không chứng minh từng quy tắc đã được cài đặt. Tôi coi kết quả pass của nhóm này là chưa kết luận được cho tới khi A-01 pass. A-09 khác A-08 ở chỗ có dấu cách: đây là case phân biệt được việc hệ thống coi dấu cách là ký tự đặc biệt, và nó làm lộ ra BUG-FR01-02.

Lần chạy đối chiếu ban đầu ghi 18 pass và 27 fail trên 45 lượt. Sau khi thêm A-16–A-19, báo cáo mới nhất ghi 30 pass và 27 fail trên 57 lượt, với cùng kết quả ở ba trình duyệt. A-12/A-13 bị lỗi kiểm tra mật khẩu chặn trước khi tới phần email, nên tôi không xem chúng là bằng chứng độc lập cho lỗi email. A-14/A-15 dùng mật khẩu mà giao diện hiện tại chấp nhận nhưng đặc tả không cho phép; dù vậy tài khoản vẫn được lưu (đã đối chiếu database), nên chúng vẫn cho thấy hệ thống không kiểm tra định dạng và tính duy nhất của email. Khi lỗi mật khẩu được sửa, cần chạy lại A-14/A-15 bằng mật khẩu hợp lệ theo đặc tả.

**Cập nhật sau review của sinh viên (commit `5ee9eb6`):** thêm A-16–A-19 dùng dấu cách để qua điều kiện phụ của regex UI hiện tại, đồng thời lần lượt thiếu độ dài, chữ hoa, chữ thường hoặc chữ số. Cả bốn case pass trên ba trình duyệt, nhưng chúng cũng đều thiếu ký tự đặc biệt được đặc tả cho phép: dấu cách không thuộc tập `@$!%*?&`. Vì vậy, kết quả xác nhận các đầu vào này bị từ chối, nhưng chưa cô lập riêng từng quy tắc đặc tả như tên case và ghi chú ban đầu nói. A-04–A-08 vẫn được đánh dấu chưa kết luận khi A-01 fail; kiểm tra riêng quy tắc ký tự đặc biệt cũng còn giới hạn do regex UI hiện tại bắt buộc dấu cách.

### FR-09 Mã giảm giá

**AI tự review (AI thực hiện trước và sau lần chạy thử; sinh viên phải bổ sung phần review của chính mình bên dưới):**

| # | Vấn đề trong bản nháp đầu của AI / rủi ro phát hiện được | Cách phát hiện | Cách sửa |
|---|---|---|---|
| R1 | So sánh số tiền theo chuỗi ("50,000 ₫") phụ thuộc locale của trình duyệt vì SUT dùng `toLocaleString()` | Xem định dạng thực tế trên trình duyệt | Đọc số bằng `utils/money.js` (`parseVnd`) rồi so sánh số |
| R2 | Chờ tiêu đề "Giỏ Hàng" theo kiểu khớp chuỗi con sẽ khớp cả "Giỏ hàng của bạn đang trống" → che mất lỗi giỏ rỗng | Review locator (khớp mặc định không phân biệt hoa thường) | Thêm `exact: true` |
| R3 | Locator ô tổng tiền lọc theo khung chứa nhãn khớp nhiều thẻ `div` lồng nhau | Review locator | Dùng `getByRole('spinbutton')` — ô số duy nhất trên trang |
| R4 | Case "áp dụng thành công" khi fail chỉ báo "element not found", không cho biết SUT hiện lỗi gì | Đọc kết quả chạy thử | Assert trên cả khối mã giảm giá để báo cáo hiện nguyên văn thông báo lỗi |
| R5 | Dùng chung `test@eshop.com` cho mọi test và 3 trình duyệt sẽ làm số lượt dùng mã (C5) bị cộng dồn | Phân tích bảng `coupon_usage` | Mỗi test tạo một user mới qua API (`{uid}`) |
| R6 | Test biên ngưỡng bằng mã phần trăm sẽ lẫn lỗi công thức với lỗi ngưỡng | Rút kinh nghiệm case bị che ở FR-01 | Test biên dùng mã cố định BIGBUY/VIP100 |
| R7 | Điều kiện C4 (phải đăng nhập) không thể kiểm tra hết qua giao diện vì giỏ hàng chặn khách trước | Đọc `Cart.jsx` | Tách thành B-17 (cổng giao diện) và B-18 (gọi trực tiếp API mà trang Checkout dùng) |

**Hạn chế đã biết:** các case biên nhập thẳng tổng tiền vào ô sửa được của trang Checkout, vì mọi sản phẩm mẫu đều ≥ 4.000.000 ₫; nếu SUT khoá ô này thì phải thêm sản phẩm giá thấp (qua FR-15/FR-16) để tạo giỏ hàng thật.

**Không tự động hoá:** mã bị vô hiệu (`is_active = 0`) — không có giao diện hay API nào để tắt mã, kể cả trang quản lý FR-17. (Biên ngày hết hạn đã được thêm sau, xem phần cập nhật bên dưới.)

**Review của sinh viên:**

Tôi đã đối chiếu bộ test FR-09 với dữ liệu JSON, luồng checkout, API áp coupon và báo cáo ba trình duyệt. Tôi đồng ý với các chỉnh sửa của Claude: so sánh số tiền dưới dạng số để tránh lệ thuộc định dạng theo locale; dùng locator chính xác hơn cho tiêu đề giỏ hàng và ô tổng tiền; tạo user riêng cho từng test để lượt dùng coupon không chồng lấn; dùng coupon cố định để kiểm tra biên mức tối thiểu; và kiểm tra riêng cổng đăng nhập trên giao diện lẫn API.

Báo cáo hiện tại ghi 51 pass và 12 fail trên 63 lượt chạy (21 case × 3 trình duyệt), với cùng kết quả ở Chromium, Firefox và WebKit. Các lỗi B-01, B-04/B-05 và B-18 khớp với hành vi SUT được ghi nhận: công thức coupon phần trăm sai, coupon bị từ chối tại đúng ngưỡng tối thiểu, và API vẫn áp coupon khi không có JWT. Các case đối chứng hợp lệ B-02/B-03 pass. B-21 bổ sung kiểm tra trên tổng giỏ hàng thật; B-11/B-12 vẫn là test thăm dò vì đặc tả không quy định chuẩn hoá chữ hoa hay khoảng trắng.

Tôi cũng lưu ý B-11/B-12 là kiểm tra thăm dò cách giao diện viết hoa và loại khoảng trắng; đặc tả chưa quy định rõ hai hành vi này. Các test biên nhập tổng tiền trực tiếp vào ô có thể sửa, nên chúng kiểm tra xử lý coupon với số tiền được gửi từ giao diện chứ chưa chứng minh tổng giỏ hàng thực được tính đúng. Biên hết hạn đúng ngày chưa được tự động hóa vì cần tạo coupon qua chức năng quản lý coupon (FR-17); coupon bị vô hiệu hóa thì không tạo được bằng giao diện hay API nào, vì FR-17 chỉ hỗ trợ thêm, xem và xóa. Tôi xem bộ test là nền tảng phù hợp, đồng thời sẽ giữ rõ các giả định và giới hạn này khi diễn giải kết quả.

**Cập nhật sau review của sinh viên (commit `e9513a8`):** thêm B-19 (mã hết hạn ngày mai vẫn dùng được) và B-20 (mã hết hạn hôm nay bị từ chối, theo C2 "ngày hiện tại phải trước `expired_at`"). Mỗi case tự tạo mã qua API admin của FR-17. Cả hai pass trên 3 trình duyệt. Hạn chế: SUT so với nửa đêm UTC, nên chạy từ 00:00 đến 07:00 giờ Việt Nam thì B-20 sẽ fail.

**Cập nhật tiếp (commit thêm B-21):** để bù hạn chế "test biên sửa thẳng tổng tiền", B-21 thêm 2 sản phẩm vào giỏ, kiểm tra tổng tạm tính bằng tổng các dòng, ô tổng ở Checkout bằng tổng tạm tính, rồi áp BIGBUY trên chính số đó; pass trên 3 trình duyệt. Báo cáo HTML gắn chú thích "edited total" cho các case gõ tổng tiền và "exploratory" cho B-11/B-12, nên người đọc báo cáo thấy giới hạn ngay ở từng test.

### FR-17 Quản lý mã giảm giá

**AI tự review (AI thực hiện trước và sau lần chạy thử; sinh viên phải bổ sung phần review của chính mình bên dưới):**

| # | Vấn đề trong bản nháp đầu của AI / rủi ro phát hiện được | Cách phát hiện | Cách sửa |
|---|---|---|---|
| R1 | Đăng nhập admin bằng giao diện sẽ ghi mật khẩu vào trace và video của báo cáo HTML (cấu hình giữ trace/video cho mọi test fail, và FR-17 có nhiều case fail do bug) | Review cấu hình báo cáo | Đăng nhập bằng `fetch` của Node ngoài trình duyệt, chỉ đưa token vào `localStorage` qua `addInitScript` |
| R2 | Form admin không có nhãn, menu bên trái là thẻ `<li>` không có role nút/link | Đọc `frontend-admin/src/App.jsx` | Tìm ô theo placeholder và mục menu theo `listitem` có đúng chữ "Mã Giảm Giá" (`pages/AdminCouponPage.js`) |
| R3 | Case "bị từ chối" nếu chỉ kiểm tra "không có hàng mới" sẽ pass ngay, trước khi danh sách kịp tải lại | Suy luận về thời điểm `fetchData()` chạy lại | Chờ response `POST /api/admin/coupons` và kiểm tra mã HTTP trước, rồi tới thông báo lỗi, cuối cùng mới đếm hàng |
| R4 | Case "form chặn" (C-11–C-13) chỉ kiểm tra không có hàng mới thì không phân biệt được form chặn hay API từ chối | Review assertion | Đếm số request tạo mã (phải bằng 0) và đọc `validity` của đúng ô bị chặn |
| R5 | Form chỉ gửi được giá trị mà ô cho phép, nên quy tắc phía server (số lượt = 0, loại mã sai, quyền admin) không kiểm tra được qua giao diện | Thấy C-11 pass nhờ `min="1"` trong khi backend không kiểm tra | Thêm C-14–C-16 gọi thẳng API mà form dùng; C-16 dùng token của user thường tạo mới |
| R6 | Danh sách định dạng tiền bằng `toLocaleString()`, kết quả khác nhau theo locale trình duyệt | Rút kinh nghiệm R1 của FR-09 | Cố định `locale: 'en-US'` cho file test, vì ở đây chính chuỗi hiển thị là thứ cần kiểm tra |
| R7 | Bản nháp gọi `res.status()` trên `Response` của `fetch` (đây là thuộc tính, không phải hàm) trong thông báo lỗi của C-16 | Review code trước khi chạy | Đổi thành `res.status` |
| R8 | Lần chạy chính thức đầu tiên báo 33 fail, phần lớn là timeout ở Firefox/WebKit | Đọc trace: riêng bước mở trang mất 35 s; CPU máy ở mức 100% do một ứng dụng khác | Không tăng timeout hay thêm retry để che đi; tắt ứng dụng đó, xoá báo cáo hỏng và chạy lại: 0 timeout, kết quả giống nhau ở 3 trình duyệt |

**Hạn chế đã biết:** form tạo mã được tìm bằng tiêu đề "Tạo mã giảm giá mới" và các ô bằng placeholder; đổi chữ trên giao diện sẽ làm hỏng locator. Mỗi lần chạy để lại mã test trong DB cho tới khi khởi động lại backend.

**Không tự động hoá / chưa có test:**
- Sửa mã (chữ U trong CRUD): SUT không có giao diện hay API sửa mã.
- Xoá mã không có hộp thoại xác nhận (C4): đặc tả không yêu cầu.

**Đã bổ sung sau lần chạy đầu:** C-17/C-18 kiểm tra biên phần trăm 100/101 (commit `0cc087f`; C-18 fail, BUG-FR17-06); C-19 kiểm tra user thường xoá mã qua API (commit `affd625`; fail, gộp vào BUG-FR17-05). Các hàm gọi API dùng chung được tách ra `automation/utils/api.js` (commit `a1c890c`).

**Review của sinh viên:**

Tôi đã đối chiếu 19 case FR-17 với dữ liệu JSON, giao diện quản trị, API coupon và báo cáo ba trình duyệt. Tôi đồng ý với cách Claude tách test giao diện khỏi test API: C-11 kiểm tra form chặn số lượt dùng bằng 0, còn C-14 kiểm tra trực tiếp API; C-16 và C-19 dùng token user thường để kiểm tra quyền tạo và xoá coupon. Các assertion chờ phản hồi API, đối chiếu dữ liệu đã lưu qua API danh sách coupon và kiểm tra validation của form giúp phân biệt lỗi giao diện với lỗi phía server.

Báo cáo cuối ghi 33 pass và 24 fail trên 57 lượt chạy, với kết quả giống nhau ở Chromium, Firefox và WebKit. Các lỗi ở C-08/09, C-10, C-15, C-16, C-18 và C-19 phù hợp với phản hồi API và dữ liệu đã lưu. Riêng C-14, API trả thành công nhưng chuyển giá trị 0 thành 1. Tôi giữ đây là bug mức thấp về validation và phản hồi cho client, vì dữ liệu cuối cùng vẫn thoả điều kiện giá trị tối thiểu là 1. Với C-18, giới hạn phần trăm không quá 100 là quy tắc suy ra, đặc tả chỉ yêu cầu giá trị dương.

Tôi cũng ghi nhận phần Update chưa kiểm tra được vì SUT không có giao diện hay API sửa coupon. Một số locator dựa vào placeholder và tiêu đề nên có thể hỏng nếu chữ trên giao diện thay đổi. Các coupon tạo trong lần chạy vẫn nằm trong database cho tới khi backend được khởi động lại. Tôi xem bộ test là nền tảng tốt, đồng thời giữ rõ những giới hạn và giả định này khi kết luận.

## 7. Kết quả chạy

| Chức năng | Số test case thiết kế | Đã tự động hoá | Chromium | Firefox | WebKit | Đường dẫn báo cáo HTML |
|---|---:|---:|---|---|---|---|
| Pool A — FR-01 | 19 | 19 | 10 pass / 9 fail | 10 pass / 9 fail | 10 pass / 9 fail | `automation/reports/pool-a-2026-12-08T15-26-50.654Z` |
| Pool B — FR-09 | 21 | 21 | 17 pass / 4 fail | 17 pass / 4 fail | 17 pass / 4 fail | `automation/reports/pool-b-2026-12-08T15-57-57.710Z` |
| Pool C — FR-17 | 19 | 19 | 11 pass / 8 fail | 11 pass / 8 fail | 11 pass / 8 fail | `automation/reports/pool-c-2026-12-08T15-32-54.655Z` |
| **Tổng** | **59** | **59** | 38 pass / 21 fail | 38 pass / 21 fail | 38 pass / 21 fail |  |

177 lượt chạy (59 case × 3 trình duyệt): 114 pass, 63 fail, 0 skip, 0 flaky. Các lần chạy trước (ít case hơn) vẫn được giữ trong `automation/reports/` và liệt kê trong `automation/reports/README.md`.

## 8. Bug tìm được

Mỗi bug có mã, mức độ, môi trường, bước tái hiện, kết quả mong đợi, kết quả thực tế, ảnh chụp và link GitHub Issue trong `BUG_REPORTS.md`.

14 bug đã được tạo thành issue trên repo nhóm [eshop-sut](https://github.com/nguyenanhtuan2702/eshop-sut/issues?q=is%3Aissue%20HW04%20in%3Atitle) ngày 2026-12-08; ảnh chụp trang Issues ở `docs/evidence/issues/`.

| Bug | Tiêu đề | Mức độ | Issue |
|---|---|---|---|
| BUG-FR01-01 | Đăng ký từ chối mật khẩu mạnh hợp lệ có ký tự đặc biệt được phép | Cao | [eshop-sut#216](https://github.com/nguyenanhtuan2702/eshop-sut/issues/216) |
| BUG-FR01-02 | Mật khẩu có dấu cách, không có ký tự đặc biệt lại được chấp nhận | Trung bình | [eshop-sut#217](https://github.com/nguyenanhtuan2702/eshop-sut/issues/217) |
| BUG-FR01-03 | Form đăng ký không có ô xác nhận mật khẩu | Trung bình | [eshop-sut#218](https://github.com/nguyenanhtuan2702/eshop-sut/issues/218) |
| BUG-FR01-04 | Email không có '@' vẫn đăng ký được | Cao | [eshop-sut#219](https://github.com/nguyenanhtuan2702/eshop-sut/issues/219) |
| BUG-FR01-05 | Đăng ký lại được email đã tồn tại | Cao | [eshop-sut#220](https://github.com/nguyenanhtuan2702/eshop-sut/issues/220) |
| BUG-FR09-01 | Mã phần trăm tính sai: SAVE10 làm tổng tiền tăng thay vì giảm | Nghiêm trọng (sai tiền thanh toán) | [eshop-sut#221](https://github.com/nguyenanhtuan2702/eshop-sut/issues/221) |
| BUG-FR09-02 | Đơn có tổng đúng bằng mức tối thiểu bị từ chối | Trung bình | [eshop-sut#222](https://github.com/nguyenanhtuan2702/eshop-sut/issues/222) |
| BUG-FR09-03 | API áp mã giảm giá không yêu cầu đăng nhập | Cao (bảo mật) | [eshop-sut#223](https://github.com/nguyenanhtuan2702/eshop-sut/issues/223) |
| BUG-FR17-01 | Tạo được mã có giá trị giảm bằng 0 hoặc âm | Trung bình | [eshop-sut#224](https://github.com/nguyenanhtuan2702/eshop-sut/issues/224) |
| BUG-FR17-02 | Tạo được mã có đơn tối thiểu âm | Thấp | [eshop-sut#225](https://github.com/nguyenanhtuan2702/eshop-sut/issues/225) |
| BUG-FR17-03 | API nhận số lần dùng tối đa = 0 nhưng âm thầm lưu thành 1 | Thấp | [eshop-sut#226](https://github.com/nguyenanhtuan2702/eshop-sut/issues/226) |
| BUG-FR17-04 | API nhận loại mã không hợp lệ, danh sách hiển thị sai thành "Cố định" | Thấp | [eshop-sut#227](https://github.com/nguyenanhtuan2702/eshop-sut/issues/227) |
| BUG-FR17-05 | User thường tạo và xoá được mã giảm giá qua API admin | Nghiêm trọng (bảo mật) | [eshop-sut#228](https://github.com/nguyenanhtuan2702/eshop-sut/issues/228) |
| BUG-FR17-06 | Tạo được mã phần trăm lớn hơn 100% | Thấp | [eshop-sut#229](https://github.com/nguyenanhtuan2702/eshop-sut/issues/229) |

## 9. Phân tích đa trình duyệt

Ba báo cáo mới nhất cho kết quả giống nhau trên Chromium, Firefox và WebKit: FR-01 có 10 pass/9 fail mỗi trình duyệt; FR-09 có 17 pass/4 fail; FR-17 có 11 pass/8 fail. Tổng cộng là 177 lượt (59 case × 3), gồm 114 pass, 63 fail, 0 skip và 0 flaky. Không thấy lỗi chỉ xuất hiện trên một trình duyệt; các fail lặp lại nhất quán và được phân tích theo hành vi SUT trong phần bug. Một số lần chạy trước bị timeout khi máy quá tải đã được chạy lại; chúng không nằm trong các báo cáo cuối dùng cho bảng tổng kết. Kết quả giống nhau giữa các trình duyệt cho thấy không có khác biệt quan sát được trong lần chạy này, nhưng tự nó không chứng minh mọi expected result đều đúng. Cần giữ các giới hạn đã nêu: A-16–A-19 chưa cô lập đầy đủ quy tắc mật khẩu, B-20 phụ thuộc mốc ngày UTC của SUT, và giới hạn 100% ở C-18 được suy ra chứ không ghi rõ trong đặc tả.

## 10. Video demo

**Video Task 2 — demo FR-17**

- **Link YouTube (unlisted):** https://www.youtube.com/watch?v=ke5mLUHFQkE
- **Thời lượng:** 10:49
- **Nội dung bằng chứng đã quay:** Demo FR-17, gồm chạy test trên Chromium, Firefox và WebKit, xem báo cáo HTML, trình bày các lỗi cùng giới hạn kiểm thử.

**Video demo Agent Skill — áp dụng skill cho FR-05**

- **Link YouTube (unlisted):** https://www.youtube.com/watch?v=VEC0m5KPpBc
- **Nội dung:** Dùng skill `playwright-feature-automation` cho FR-05 từ khảo sát tới chạy 3 trình duyệt; chi tiết ở `docs/skill-demo/FR-05.md`.

## 11. Kết luận

Ba chức năng chính có 59 test case, đều được tự động hoá và chạy trên ba trình duyệt; lần tổng hợp mới nhất có 177 lượt, 114 pass và 63 fail. Các fail được dùng để ghi nhận 14 issue có bước tái hiện và bằng chứng. Kết quả cho thấy automation tìm được lỗi ở cả giao diện và API, đồng thời giúp phát hiện nơi test ban đầu có thể kết luận quá mức.

Các giới hạn cần giữ khi diễn giải: case mật khẩu FR-01 chưa tách riêng hết từng quy tắc; một số test FR-09 là thăm dò và B-20 phụ thuộc múi giờ; FR-17 chưa kiểm tra được Update vì SUT không có chức năng sửa, còn C-18 là quy tắc suy ra. Bài học chính là cần đối chiếu test với đặc tả và hành vi thật, kiểm tra case đối chứng, đồng bộ đúng thời điểm và phân biệt bug xác nhận với giả định. Video Task 2 về FR-17 được liên kết ở §10; video Agent Skill FR-05 là sản phẩm riêng, có link trong `agent-skill/README.md`.

## Phụ lục

- Phụ lục A — AI Audit Report (`AI_AUDIT_LOG.md`)
- Phụ lục B — AI Critique (`AI_CRITIQUE.md`, 200–300 từ)
- Phụ lục C — Git commit log (`GIT_COMMIT_LOG.txt`)
- Phụ lục D — Báo cáo bug và ảnh chụp (`BUG_REPORTS.md`, `evidence/`)
