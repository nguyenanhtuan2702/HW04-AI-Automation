# Báo cáo HTML

Chạy `npm run test:pool-a`, `npm run test:pool-b` hoặc `npm run test:pool-c` trong thư mục `automation/`. Mỗi lần chạy tạo một thư mục báo cáo riêng có gắn thời gian. Báo cáo HTML thực tế phải được commit lên repo public theo yêu cầu đề bài.

Tiêu đề báo cáo có dạng `Run by: <MSSV> | <thời gian ISO>`, và cùng thông tin đó nằm trong phần metadata của Playwright. Trước khi nộp, mở báo cáo để kiểm tra cả hai thông tin đều hiển thị.

Danh sách các lần chạy:

| Thư mục | Chức năng | Trình duyệt | Kết quả |
|---|---|---|---|
| `pool-a-2026-12-08T13-11-12.497Z` | FR-01 | Chromium, Firefox, WebKit | 45 lượt: 18 pass, 27 fail |
| `pool-b-2026-12-08T14-26-23.229Z` | FR-09 | Chromium, Firefox, WebKit | 54 lượt: 42 pass, 12 fail |
| `pool-c-2026-12-08T15-07-04.900Z` | FR-17 | Chromium, Firefox, WebKit | 48 lượt: 30 pass, 18 fail |
| `pool-a-2026-12-08T15-26-50.654Z` | FR-01 (thêm A-16–A-19) | Chromium, Firefox, WebKit | 57 lượt: 30 pass, 27 fail |
| `pool-b-2026-12-08T15-29-35.337Z` | FR-09 (thêm B-19, B-20) | Chromium, Firefox, WebKit | 60 lượt: 48 pass, 12 fail |
| `pool-c-2026-12-08T15-32-54.655Z` | FR-17 (thêm C-17–C-19) | Chromium, Firefox, WebKit | 57 lượt: 33 pass, 24 fail |
| `pool-b-2026-12-08T15-57-57.710Z` | FR-09 (thêm B-21) | Chromium, Firefox, WebKit | 63 lượt: 51 pass, 12 fail |
| `pool-c-2026-12-09T08-05-21.937Z` | FR-17 (chạy lại khi quay video demo Task 2) | Chromium, Firefox, WebKit | 57 lượt: 33 pass, 24 fail |
| `fr-05-2026-12-09T09-09-49.076Z` | FR-05 (demo Agent Skill, không thuộc 3 chức năng chấm) | Chromium, Firefox, WebKit | 63 lượt: 18 pass, 45 fail (2 timeout do môi trường) |

Một lần chạy FR-09 lúc 15:53Z bị 5 timeout ở Firefox do máy đang tải nặng; báo cáo đó đã bị xoá và chạy lại (xem AI_AUDIT_LOG Tương tác 014).

Báo cáo dùng cho bảng tổng kết: `pool-a-2026-12-08T15-26-50.654Z`, `pool-b-2026-12-08T15-57-57.710Z`, `pool-c-2026-12-08T15-32-54.655Z`. Cả 9 báo cáo đều có tiêu đề `Run by: 23120184 | <thời gian ISO>`.
