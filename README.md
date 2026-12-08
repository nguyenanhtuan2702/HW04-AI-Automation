# HW04-AI — Kiểm thử tự động (Automation Testing)

**MSSV:** 23120184  
**Môn học:** Kiểm thử phần mềm  
**Bài tập:** HW04-AI — Automation Testing  
**Chức năng chọn:** FR-01 Đăng ký tài khoản (Pool A), FR-09 Mã giảm giá (Pool B), FR-17 Quản lý mã giảm giá CRUD (Pool C)  
**Báo cáo bug:** GitHub Issues trên repo nhóm https://github.com/nguyenanhtuan2702/eshop-sut/issues  
**Trạng thái:** FR-01, FR-09 và FR-17 đã tự động hoá và chạy trên 3 trình duyệt (59 test case, 14 bug nháp, chưa tạo issue); chưa có video demo.

## Cấu trúc thư mục

- `assignment/` — file PDF đề bài gốc.
- `docs/` — kế hoạch, lựa chọn chức năng, ma trận test case, báo cáo chính, bug report, AI audit log và các mẫu tài liệu.
- `automation/` — project Playwright (JavaScript) chạy trên Chromium, Firefox và WebKit.
- `agent-skill/` — Agent Skill dùng lại cho quy trình tự động hoá có AI hỗ trợ.
- `eshop-sut/` — mã nguồn SUT do script clone tải về. Thư mục này **không** được đưa lên repo (đã có trong `.gitignore`).

## Bắt đầu (Windows PowerShell)

1. Đọc `docs/WORK_PLAN.md` và `docs/FEATURE_SELECTION.md` (chức năng đã chọn và phân tích mã nguồn).
2. Mở PowerShell tại thư mục này và chạy:

   ```powershell
   .\scripts\clone-sut.ps1
   ```

3. Làm theo `docs/SUT_SETUP.md` để cài và chạy backend, web người dùng và web admin của EShop.
4. Mở terminal thứ hai tại `automation/`, sao chép `.env.example` thành `.env`, rồi điền thông tin tài khoản test. **Không** commit `.env`.
5. Cài Playwright và trình duyệt:

   ```powershell
   npm install
   npx playwright install chromium firefox webkit
   ```

6. Viết test case đã thiết kế vào `automation/tests/pool-a.spec.js`, `pool-b.spec.js`, `pool-c.spec.js`. Dữ liệu test đặt trong file JSON tương ứng ở `automation/test-data/`.
7. Chạy từng chức năng:

   ```powershell
   npm run test:pool-a
   npm run test:pool-b
   npm run test:pool-c
   ```

   Mỗi lệnh chạy chức năng đó trên cả 3 trình duyệt và tạo một báo cáo HTML riêng trong `automation/reports/`. Tiêu đề báo cáo có dạng `Run by: <MSSV> | <thời gian ISO>`.

8. Dùng Agent Skill `agent-skill/playwright-feature-automation/` cho một chức năng mới (cách cài: `agent-skill/README.md`). Chạy chức năng mới bằng `npm run test:feature -- <slug>`.
9. Làm theo `docs/COMMIT_PLAN.md` để có ít nhất 8 commit có sửa file test `.spec.js`.

## Lưu ý quan trọng

- Mọi số liệu (pass/fail, bug, báo cáo, video) chỉ được ghi khi đã thực sự chạy hoặc thực hiện.
- Tài khoản mẫu và cách reset dữ liệu được ghi trong `docs/SUT_SETUP.md`.

## Nguồn chính thức

- Repo SUT: https://github.com/ttbhanh/eshop-sut
- File PDF đề bài nằm trong `assignment/`.
