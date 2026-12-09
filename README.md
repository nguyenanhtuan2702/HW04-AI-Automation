# HW04-AI — Kiểm thử tự động (Automation Testing)

**MSSV:** 23120184  
**Họ tên:** Nguyễn Anh Tuấn  
**Môn học:** Kiểm thử phần mềm  
**Bài tập:** HW04-AI — Automation Testing  
**SUT:** EShop — https://github.com/ttbhanh/eshop-sut (commit `85af3ba`)  
**Repo bài làm (public):** https://github.com/nguyenanhtuan2702/HW04-AI-Automation  
**Chức năng chọn (giống HW02):** FR-01 Đăng ký tài khoản (Pool A), FR-09 Mã giảm giá (Pool B), FR-17 Quản lý mã giảm giá CRUD (Pool C)

## Tóm tắt kết quả test

| Chỉ số | Giá trị |
|---|---|
| Số chức năng | 3 (FR-01, FR-09, FR-17) |
| Số test case thiết kế / đã tự động hoá | 59 / 59 (FR-01: 19, FR-09: 21, FR-17: 19) |
| Số test case đã chạy | 59 trên mỗi trình duyệt (Chromium, Firefox, WebKit) |
| Số lượt chạy (case × trình duyệt) | 177 |
| Pass / Fail / Skip / Flaky | 114 / 63 / 0 / 0 |
| Số lần chạy theo trình duyệt (chức năng × trình duyệt) | 9 (3 chức năng × 3 trình duyệt), mỗi chức năng có một báo cáo HTML riêng |
| Số bug | 14 (FR-01: 5, FR-09: 3, FR-17: 6), đều đã tạo GitHub Issue |
| Video demo Task 2 (FR-17, 10:49) | https://www.youtube.com/watch?v=ke5mLUHFQkE |
| Video demo Agent Skill (FR-05) | https://www.youtube.com/watch?v=VEC0m5KPpBc |

Kết quả theo chức năng (báo cáo mới nhất, cùng kết quả trên cả 3 trình duyệt):

| Chức năng | Case | Lượt chạy | Pass | Fail | Báo cáo HTML |
|---|---:|---:|---:|---:|---|
| FR-01 Đăng ký tài khoản | 19 | 57 | 30 | 27 | `automation/reports/pool-a-2026-12-08T15-26-50.654Z` |
| FR-09 Mã giảm giá | 21 | 63 | 51 | 12 | `automation/reports/pool-b-2026-12-08T15-57-57.710Z` |
| FR-17 Quản lý mã giảm giá | 19 | 57 | 33 | 24 | `automation/reports/pool-c-2026-12-08T15-32-54.655Z` |
| **Tổng** | **59** | **177** | **114** | **63** | |

Mọi báo cáo HTML có tiêu đề `Run by: 23120184 | <thời gian ISO>`. Các test fail là do bug của SUT (xem `docs/BUG_REPORTS.md`); phân tích chi tiết trong `docs/MAIN_REPORT.md` §7–§9.

**Bug report:** `docs/BUG_REPORTS.md`; issue trên repo nhóm: https://github.com/nguyenanhtuan2702/eshop-sut/issues/216 đến /229; ảnh chụp trang Issues ở `docs/evidence/issues/`.

## Bảng tự đánh giá

| STT | Tiêu chí | Điểm tối đa | Điểm tự chấm |
|---:|---|---:|---:|
| 1 | Task 1 — Chức năng A (FR-01) | 25 | 24 |
| 1 | Task 1 — Chức năng B (FR-09) | 25 | 24 |
| 1 | Task 1 — Chức năng C (FR-17) | 25 | 24 |
| 2 | Task 2 — Video demo | 15 | 14 |
| 3 | Agent Skills | 10 | 9 |
|  | **Tổng** | **100** | **95** |

Lý do và bằng chứng cho từng dòng: `docs/SELF_ASSESSMENT.md`.

## Tài liệu nộp

| Yêu cầu của đề | File |
|---|---|
| Báo cáo chính (Markdown + PDF), gồm review / phân tích thiếu sót | `docs/MAIN_REPORT.md`, `docs/pdf/MAIN_REPORT.pdf` |
| AI Audit Report (Markdown + PDF) | `docs/AI_AUDIT_LOG.md`, `docs/pdf/AI_AUDIT_LOG.pdf` |
| AI Critique (Markdown + PDF) | `docs/AI_CRITIQUE.md`, `docs/pdf/AI_CRITIQUE.pdf` |
| Báo cáo HTML đa trình duyệt | `automation/reports/` (danh sách: `automation/reports/README.md`) |
| Script test và dữ liệu test | `automation/tests/`, `automation/test-data/` |
| Bug report và ảnh chụp | `docs/BUG_REPORTS.md`, `docs/evidence/` |
| Git commit log | `docs/GIT_COMMIT_LOG.txt` |
| Ma trận test case, lựa chọn chức năng | `docs/TEST_CASE_MATRIX.md`, `docs/FEATURE_SELECTION.md` |
| Agent Skill và demo | `agent-skill/`, `docs/skill-demo/FR-05.md` |

**Lưu ý về file zip nộp Moodle (giới hạn 20 MB):** zip không chứa thư mục `.git`. Mỗi báo cáo HTML trong `automation/reports/` giữ nguyên `index.html` (kết quả, tiêu đề `Run by: 23120184 | <thời gian ISO>`), ảnh chụp lỗi và error context; chỉ bỏ video `.webm`, file trace `.zip` và trình xem trace. Báo cáo đầy đủ (kèm video và trace) nằm trên repo GitHub ở cùng đường dẫn.

## Cấu trúc thư mục

- `assignment/` — file PDF đề bài gốc.
- `docs/` — báo cáo chính, lựa chọn chức năng, ma trận test case, bug report, AI audit log, AI critique, bằng chứng và bản PDF.
- `automation/` — project Playwright (JavaScript) chạy trên Chromium, Firefox và WebKit.
- `agent-skill/` — Agent Skill dùng lại cho quy trình tự động hoá có AI hỗ trợ.
- `scripts/` — script clone SUT.
- `eshop-sut/` — mã nguồn SUT do script clone tải về; **không** đưa lên repo (có trong `.gitignore`).

## Cách chạy lại (Windows PowerShell)

1. Clone SUT: `.\scripts\clone-sut.ps1`, rồi làm theo `eshop-sut/README.md` để chạy backend, web người dùng và web admin.
2. Trong `automation/`: sao chép `.env.example` thành `.env` và điền MSSV cùng tài khoản test (tài khoản mẫu ở `eshop-sut/backend/database.js`). **Không** commit `.env`.
3. Cài đặt:

   ```powershell
   npm install
   npx playwright install chromium firefox webkit
   ```

4. Chạy từng chức năng trên cả 3 trình duyệt; mỗi lệnh tạo một báo cáo HTML trong `automation/reports/`:

   ```powershell
   npm run test:pool-a
   npm run test:pool-b
   npm run test:pool-c
   ```

5. Chức năng mới làm bằng Agent Skill: `npm run test:feature -- <slug>` (cách cài skill: `agent-skill/README.md`).
