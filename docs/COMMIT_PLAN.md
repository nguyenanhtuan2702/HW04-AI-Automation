# Kế hoạch commit Git — cần 8 commit có sửa script test

Đề bài chỉ tính các commit có sửa file `.spec.js`, `.spec.ts` hoặc file script test tương đương. Commit chỉ sửa README, báo cáo, PDF hay dữ liệu thì **không** được tính.

Bảng dưới là trình tự gợi ý, không phải lịch sử commit viết sẵn. Mỗi commit phải chứa thay đổi thật trên script test và chỉ được tạo sau khi đã review code.

| # | Commit message gợi ý | Thay đổi script test cần có | Trạng thái |
|---:|---|---|---|
| 1 | `test(fr-01): add data-driven registration tests for 3 browsers` | Test FR-01 data-driven đã review | Đã làm — `2d6e7bb` |
| 2 | `test(fr-01): ...` | Cải tiến thật cho test FR-01 sau review (locator, assertion, case thiếu) | Chưa |
| 3 | `test(fr-09): add core coupon scenarios` | Test FR-09 các luồng chính | Chưa |
| 4 | `test(fr-09): cover invalid and boundary states` | Test FR-09 negative/biên | Chưa |
| 5 | `test(fr-17): add admin coupon CRUD scenarios` | Test FR-17 các luồng positive | Chưa |
| 6 | `test(fr-17): add validation cases` | Test FR-17 negative/kiểm tra dữ liệu | Chưa |
| 7 | `test: stabilize selectors and assertions across browsers` | Cải tiến thật trên một hoặc nhiều file `.spec.js` | Chưa |
| 8 | `test: ...` | Thay đổi thật khác trên script test | Chưa |

Kiểm tra mỗi commit trước khi tính:

```powershell
git show --stat --oneline HEAD
git show --name-only --format= HEAD
```

Mỗi commit được tính phải có ít nhất một file script test bị thay đổi. Giữ nguyên lịch sử repo public và xuất commit log thật bằng:

```powershell
git log --oneline --decorate --stat > docs/GIT_COMMIT_LOG.txt
```
