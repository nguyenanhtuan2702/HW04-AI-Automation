# AI Audit Report — HW04-AI

The assignment requires an explicit AI declaration and an interaction log including the AI tool name, date/time, prompt and AI output. Append one record for every AI interaction used for this assignment. Preserve enough detail for the instructor to audit the process.

## Declaration

I use AI tools for the following tasks: assignment analysis and workspace scaffolding (ChatGPT); project review, SUT analysis, test design, Playwright script generation, test execution and bug-report drafting (Claude Code). I will add each subsequent interaction below. Update this declaration if the actual tools or scope change.

## Interaction 001

- **AI tool:** ChatGPT (OpenAI)
- **Date/time:** 2026-12-08 19:20 +07:00 (Asia/Ho_Chi_Minh)
- **Prompt:** “Đọc bài tập này và gửi cho tui thư mục hw này và chuẩn bị cho tui thư mục repo đó để tui bắt đầu làm”
- **AI output:** Read the 8-page HW04 PDF; summarized the required feature selection, 36-case minimum, external test data, three assertion patterns, three browsers, HTML reports with student ID and ISO timestamp, human review, demo video, AI critique/audit and 8 test-script commits; created this starter workspace and Playwright scaffolding. The EShop source was not cloned in this environment because direct GitHub access failed. See the generated files and this chat for the full interaction.

## Interaction 002

- **AI tool:** Claude Code (desktop app), model Claude Opus 5.5
- **Date/time:** 2026-12-08 ~19:40 +07:00
- **Task:** Review the starter workspace against the assignment
- **Exact prompt:**

```text
Tui chọn 3 FR là 1,9,17 hiện tại bạn xem thư mục PJ hiện tại đã ổn chưa
```

- **AI output:** Read the PDF and every workspace file. Verdict: structure fits the required deliverables; all feature content still TODO; SUT not cloned; no dependencies, commits or remote; StudentID placeholders. Flagged data collisions for parallel browsers (unique emails/coupon codes) and the need to reset data.
- **Human review:** TODO (student)
- **Final result / evidence:** Chat answer only.

## Interaction 003

- **AI tool:** Claude Code, Claude Opus 5.5
- **Date/time:** 2026-12-08 ~19:50 +07:00
- **Task:** Repository decision
- **Exact prompt:**

```text
à khaon đối với bài tập này có cần tạo 1 repo rineg ko
```

- **AI output:** Yes, a separate public repo; do not fork the SUT (mixes upstream history, Issues disabled on forks by default).
- **Human review:** Student created HW04-AI-Automation and decided that bug Issues go to the group repo nguyenanhtuan2702/eshop-sut.
- **Final result / evidence:** Remote `origin` → https://github.com/nguyenanhtuan2702/HW04-AI-Automation

## Interaction 004

- **AI tool:** Claude Code, Claude Opus 5.5
- **Date/time:** 2026-12-08 ~20:00 +07:00
- **Task:** Clone and analyse the SUT for FR-01, FR-09, FR-17; install Playwright
- **Exact prompt:**

```text
https://github.com/nguyenanhtuan2702/HW04-AI-Automation đây là repo mới tạo nhưng bạn phải nhớ là phần git issues không biết bài này có yêu cầu tạo git issue ko nếu có thì bạn phải push phần git issue lên repo của nhóm là https://github.com/nguyenanhtuan2702/eshop-sut nhớ rõ chưa nếu rõ thì làm tiếp đi
```

- **AI output:** Cloned upstream SUT (`85af3ba`), compared with the group fork (only node_modules + 1 mobile line differ), read backend/frontend code, wrote the candidate-defect analysis in `FEATURE_SELECTION.md`, installed Playwright 1.65.2 + 3 browsers, then (next prompt "Commit và push") made and pushed commit `e432d7e`.
- **Human review:** TODO (student)
- **Final result / evidence:** `docs/FEATURE_SELECTION.md`, commit `e432d7e`

## Interaction 005

- **AI tool:** Claude Code, Claude Opus 5.5
- **Date/time:** 2026-12-08 20:00–20:20 +07:00
- **Task:** FR-01 test design, script generation, 3-browser run, review, bug drafts
- **Exact prompt:**

```text
Tui suawr lun roiof lamf phanaf tiepes theo ddi
```

- **AI output (step by step):**
  1. Started backend, user web and admin web; opened /register in a browser to confirm the real DOM (labels not linked to inputs, no role on the error box) and manually confirmed that `Valid@123` is rejected.
  2. Designed 15 cases (EP, BVA, error guessing, state transition, fault isolation) in `test-data/pool-a.json` and `TEST_CASE_MATRIX.md`.
  3. Generated `pages/RegisterPage.js`, `pages/LoginPage.js`, `utils/unique.js`, `tests/pool-a.spec.js` (data-driven, 5 assertion patterns).
  4. Ran `npm run test:pool-a` on Chromium/Firefox/WebKit: 45 runs, 18 passed, 27 failed (9 cases × 3 browsers).
  5. Re-ran Chromium with the line reporter to read each failure, checked the database through `GET /api/admin/users`, drafted BUG-FR01-01…05.
- **AI self-review / corrections made by the AI:** see `MAIN_REPORT.md` §6 (FR-01).
- **Human review:** TODO (student) — re-run, read every assertion, decide which bugs to file.
- **Final result / evidence:** `automation/reports/pool-a-2026-12-08T13-11-12.497Z` (title "Run by: 23120184 | 2026-12-08T13:11:16.327Z"), `docs/BUG_REPORTS.md`, `docs/evidence/fr01/`

## Interaction template — duplicate for every later use

### Interaction NNN

- **AI tool:** TODO
- **Date/time (include timezone):** TODO
- **Task:** TODO
- **Exact prompt:**

```text
TODO — paste the complete prompt
```

- **AI output:** TODO — paste or summarize the generated output sufficiently for audit; retain exact code/output separately where relevant.
- **Human review:** TODO — describe what you checked, changed, rejected or accepted.
- **Final result / evidence:** TODO — identify the committed script, test run, report or other artifact.
