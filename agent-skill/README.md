# Agent Skill: `playwright-feature-automation`

Skill cho AI coding agent (Claude Code) tự động hoá kiểm thử **một** chức năng web bằng Playwright. Quy trình gồm 7 bước: khảo sát, thiết kế ≥12 case, dữ liệu JSON và script data-driven, chạy thử và tự review, chạy chính thức trên 3 trình duyệt, viết bug report và tài liệu, rồi commit. Có 4 điểm dừng để con người duyệt.

Skill được đúc kết từ chính bài HW04. Các lỗi gặp phải khi làm FR-01, FR-09 và FR-17 được ghi thành bảng kiểm trong `references/pitfalls.md`.

## Cấu trúc

```
agent-skill/
├── README.md                     (file này)
└── playwright-feature-automation/
    ├── SKILL.md                  quy trình chính (frontmatter name + description)
    ├── references/
    │   ├── pitfalls.md           19 lỗi hay gặp, ví dụ thật, cách làm đúng
    │   └── evidence.md           phân loại fail, mẫu bug report, quy tắc tạo issue
    └── templates/
        ├── feature.spec.template.js     khung spec: for + switch(outcome) + annotation
        └── feature-data.template.json   khung dữ liệu: cases, baseUrl, {uid}
```

Skill dựa vào những phần đã có trong `automation/`:
- `utils/`: `load-test-data`, `unique`, `money`, `api`, `dates`.
- Cấu hình `playwright.config.js`: tiêu đề `Run by: <MSSV> | <ISO>`, 3 trình duyệt, ảnh chụp, trace và video khi fail.
- Trình chạy `scripts/run-pool.mjs`, nhận mọi slug có cả `tests/<slug>.spec.js` lẫn `test-data/<slug>.json`:

  ```powershell
  npm --prefix automation run test:feature -- <slug>
  ```

## Cài đặt

Chép thư mục skill vào `.claude/skills/` của project (hoặc vào `~/.claude/skills/` để dùng cho mọi project):

```powershell
New-Item -ItemType Directory -Force .claude\skills | Out-Null; Copy-Item -Recurse -Force agent-skill\playwright-feature-automation .claude\skills\
```

Sau đó mở phiên Claude Code mới và gọi `/playwright-feature-automation`. Agent cũng tự chọn skill này khi người dùng nhờ tự động hoá kiểm thử một chức năng.

## Đã dùng skill ở đâu

| Lần dùng | Chức năng | Kết quả |
|---|---|---|
| Xây dựng skill | FR-01, FR-09, FR-17 (bài chính) | Rút ra quy trình và bảng `pitfalls.md` |
| Video demo | FR-05 Xem danh sách & Tìm kiếm sản phẩm | `docs/skill-demo/FR-05.md` (tạo trong lúc quay) |

**Video demo skill (FR-05):** [Xem trên YouTube](https://www.youtube.com/watch?v=VEC0m5KPpBc)
