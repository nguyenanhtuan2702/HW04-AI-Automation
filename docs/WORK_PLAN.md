# HW04-AI Work Plan

## Scope from the assignment

- Individual assignment, stated duration: 10 hours. Deadline is the Moodle submission link (the PDF does not state a calendar date).
- Select three web features: one from Pool A, one from Pool B, and one from Pool C. Reuse the exact choices made in HW02. If HW02 was not completed, self-declare three features from Pools A-C and explain why.
- Convert at least 12 test cases per feature into automation scripts (at least 36 total).
- Use external CSV/JSON data files, at least three distinct assertion patterns, and run each feature on Chromium, Firefox and WebKit.
- Produce HTML reports, review/correct the AI-generated scripts, log genuine defects in the report and GitHub Issues (with screenshots), and document unautomated cases.
- Record a Vietnamese narrated unlisted YouTube demo of at least 5 minutes, showing an end-to-end run, multi-browser execution, HTML report, and at least one script correction. Show face-cam or run `whoami` and `hostname` in the terminal.
- Attach the mandatory AI Audit Report and a 200-300-word AI Critique.
- Maintain a public GitHub repository with at least 8 commits that change `.spec.js`, `.spec.ts`, or equivalent test-script files.

## Suggested sequence

| Step | Work | Exit condition |
|---|---|---|
| 1 | Confirm exact HW02 feature selections | One Pool A, one Pool B, one Pool C feature recorded in `FEATURE_SELECTION.md` |
| 2 | Clone and run EShop | Backend, user web and admin web start locally; test accounts confirmed from seed data |
| 3 | Inspect each selected feature | UI flow, requirements, selectors and dependencies documented |
| 4 | Prepare test design | At least 12 positive/negative/edge test cases per feature in `TEST_CASE_MATRIX.md` |
| 5 | Generate scripts incrementally with AI | Each AI step and output captured in `AI_AUDIT_LOG.md` |
| 6 | Separate test data | Every data-driven case reads CSV/JSON; no inline arrays/objects as the test-data source |
| 7 | Human review and refinement | Fragile selectors, assertions, waits and missing boundaries checked and documented |
| 8 | Cross-browser execution | Every feature runs in Chromium, Firefox and WebKit; separate HTML report per feature/run |
| 9 | Defect documentation | Genuine failures triaged; issue screenshots and reproduction steps attached where applicable |
| 10 | Git history | At least 8 distinct commits each changing test script files |
| 11 | Reporting and demo | Main report, 200-300-word critique, AI audit, commit log, README summary and 5+ minute video link complete |
| 12 | Final packaging | ZIP contains all required items and matches the required filename pattern |

## Final ZIP name

`YOUR_STUDENT_ID_HW04_AI_Automation_<SelfAssessedGrade>.zip` where `<SelfAssessedGrade>` is a three-digit score from `000` to `100`.

## Do not fabricate

Actual browser results, timestamps inside execution reports, Git commits, discovered bugs, screenshots, video links, and AI interactions must come from real work and execution. Templates in this workspace are not evidence of completed work.
