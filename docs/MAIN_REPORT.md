# HW04-AI — Automation Testing Report

**Student ID:** 23120184  
**Student name:** TODO  
**Course:** Software Testing  
**SUT:** EShop — https://github.com/ttbhanh/eshop-sut  
**Automation tool:** Playwright (JavaScript)  
**Browsers:** Chromium, Firefox, WebKit

> Replace every TODO with information and evidence from your own design and real execution. Do not report planned runs as completed runs.

## 1. Introduction and scope

Describe the SUT, assignment objective, and the three selected features. Explain whether the selections were carried over from HW02.

## 2. Feature selection

Refer to `FEATURE_SELECTION.md`. Explain why each selected feature is in scope.

## 3. Test design

Summarize the test design technique(s), positive/negative/edge coverage, test data strategy, and at least three assertion patterns. Link to `TEST_CASE_MATRIX.md`.

## 4. Automation architecture

Describe Playwright configuration, project/browser setup, fixtures/helpers, external data files, selectors, waits, and reporting configuration.

## 5. AI-assisted generation process

Describe the step-by-step prompts used to generate tests. Link to the full `AI_AUDIT_LOG.md`.

## 6. Human review and gap analysis

For each selected feature, explain:
- What the AI generated incorrectly or incompletely.
- How the issue was detected.
- The correction made and why it is more reliable.
- Any remaining limitations or test cases not automated, with reasons.

### FR-01 Account registration

**AI self-review (done by the AI before the run; the student's own review must be added below):**

| # | Problem in the first AI draft / risk found | How detected | Correction |
|---|---|---|---|
| R1 | `getByLabel('Email')` would not work: the SUT's `<label>` has no `for`/`id` link | Inspected the accessibility tree in a real browser (inputs have no name) | Inputs located through the form row whose label has the exact text (`RegisterPage.field()`) |
| R2 | "Valid registration" checked "no error box" before the URL, which can pass instantly before the click has any effect | Code review of assertion order | URL assertion (`toHaveURL(/\/login$/)`) first, error-count check second |
| R3 | For rejection cases, asserting "still on /register" first would pass immediately (race: URL has not changed yet) | Reasoning about timing of client-side redirects | Wait for the error box (web-first `toBeVisible`) as the sync point, then check text and URL |
| R4 | A-12/A-13 (invalid/duplicate email) were rejected only because the password check fails first, so the email rules were never exercised | Failure message showed the password error, not an email error | Added fault-isolation cases A-14/A-15 with a password that passes the current UI check; confirmed results in the database |
| R5 | Header comment claimed a network-response assertion that the code did not contain; unused constant | Code review | Comment corrected, constant removed |
| R6 | Parallel browsers share one SQLite DB, so fixed emails would collide | Analysis of `database.js` | `{uid}` placeholder in JSON, resolved per browser and run (`utils/unique.js`) |

**Known limitation:** the error box is located by its CSS class (`div[class*="bg-red"]`) because the SUT gives it no `role="alert"`; this is the most fragile locator in the suite.

**Not automated:** "mismatched confirm password is rejected" — the field does not exist (BUG-FR01-03), so A-11 checks presence instead.

**Student review:** TODO — what you checked, changed or rejected yourself.

## 7. Execution results

| Feature | Test cases designed | Automated | Chromium | Firefox | WebKit | HTML report path |
|---|---:|---:|---|---|---|---|
| Pool A — FR-01 | 15 | 15 | 6 pass / 9 fail | 6 pass / 9 fail | 6 pass / 9 fail | `automation/reports/pool-a-2026-12-08T13-11-12.497Z` |
| Pool B | TODO | TODO | Not run | Not run | Not run | TODO |
| Pool C | TODO | TODO | Not run | Not run | Not run | TODO |
| **Total** | **TODO** | **TODO** |  |  |  |  |

Include actual counts for passed, failed, skipped and flaky tests. Add screenshots/links to the real HTML reports.

## 8. Defects found

For each genuine product defect, include ID, title, severity, environment, exact reproduction steps, expected result, actual result, screenshot, and GitHub Issue URL. If no genuine defect was found, state the tested scope and limitations rather than inventing one.

## 9. Multi-browser analysis

Compare actual browser outcomes. Explain any browser-specific differences and whether they are product defects, test defects, or environment issues.

## 10. Demo video

YouTube unlisted URL: TODO  
Duration: TODO  
Evidence shown: TODO

## 11. Conclusion

Summarize coverage, remaining risk and lessons from reviewing AI-generated automation.

## Appendices

- Appendix A — AI Audit Report (`AI_AUDIT_LOG.md`)
- Appendix B — AI Critique (`AI_CRITIQUE.md`, 200-300 words)
- Appendix C — Git commit log (`GIT_COMMIT_LOG.txt`)
- Appendix D — Bug reports and screenshots (if any)
