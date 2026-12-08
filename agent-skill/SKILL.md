---
name: hw04-playwright-automation
version: 1.0.0
description: A reusable, evidence-driven workflow for building data-driven Playwright tests for the EShop HW04-AI assignment across Chromium, Firefox and WebKit.
---

# HW04 Playwright Automation Skill

## Purpose

Guide an AI coding agent through the automation workflow without replacing student review or inventing execution evidence. Apply this skill to one explicitly selected EShop web feature at a time.

## Required inputs

Before editing code, confirm:

1. Student ID and local repository path.
2. Exact feature ID/name and pool (A, B or C), copied from the student's HW02 selection.
3. Relevant SUT requirement/specification and current UI route.
4. Existing manual test cases or approved test design.
5. SUT base URL, test-account setup and data-reset constraints.

If any feature selection is unknown, stop feature-specific implementation and ask for the missing selection. Do not silently pick another feature.

## Workflow

### 1. Inspect before coding

- Read the selected feature's requirements and the relevant frontend/backend implementation.
- Inspect current DOM and accessible roles/names before proposing locators.
- Trace setup, authentication, state changes and cleanup dependencies.
- Identify which tests can run independently and which require isolated data.
- Record assumptions and open questions.

### 2. Build the test design

- Create at least 12 test cases for the selected feature.
- Include positive, negative and edge/boundary cases where the requirement supports them.
- Each case must have a unique ID, objective, preconditions, external data key, steps and observable expected result.
- Avoid duplicate cases that exercise the same behavior without adding meaningful coverage.
- Do not invent requirements; mark ambiguous expected behavior for human confirmation.

### 3. Prepare external data

- Store test inputs and expected values in the matching `automation/test-data/pool-*.json` or CSV file.
- Validate the file shape and required fields before running tests.
- Do not place the feature's data matrix in inline arrays/objects in the `.spec.js` file.
- Keep secrets out of committed data files; use environment variables for credentials.

### 4. Generate Playwright scripts incrementally

- Add one coherent group of scenarios at a time to the matching `.spec.js` file.
- Use `getByRole`, `getByLabel`, `getByPlaceholder` or stable `data-testid` selectors when supported by the UI.
- Prefer auto-waiting locators and web-first assertions over fixed sleeps.
- Use at least three distinct assertion patterns across the feature suite (for example visibility, text/value, URL, count, enabled/disabled, or attribute assertions).
- Keep tests independent and make setup/cleanup explicit.
- Add useful failure context, screenshots or traces through Playwright configuration.

### 5. Human review checklist

For each generated scenario, present:

- Requirement/test-case ID mapped to the test title.
- Locator rationale and whether it is stable.
- Assertions and the user-visible behavior each one proves.
- Data source and cleanup strategy.
- Potential flakiness, environment dependence and missing boundary cases.

Do not claim a test is correct merely because it compiles. Ask the student to review meaningful logic and selectors before interpreting results.

### 6. Execute across browsers

- Run the selected feature on Chromium, Firefox and WebKit.
- Use the configured HTML reporter and verify the report title visibly includes `Run by: <StudentID>` and an ISO timestamp.
- Keep a separate report output for each feature run.
- Distinguish product failures from test-script defects, browser setup problems and SUT startup issues.
- Never fabricate counts, screenshots, timestamps or successful results.

### 7. Analyse failures and defects

- Reproduce a suspected defect independently before calling it a product bug.
- Capture exact steps, expected and actual outcomes, environment and screenshot.
- Only recommend a GitHub Issue after the student confirms it is a genuine SUT defect.
- Record any test cases not automated and the concrete reason.

### 8. Update assignment evidence

- Update `docs/TEST_CASE_MATRIX.md`, `docs/MAIN_REPORT.md`, `docs/BUG_REPORTS.md` and `docs/AI_AUDIT_LOG.md` with factual details.
- The AI audit entry must include tool, date/time, exact prompt, output and the student's review.
- Leave the AI Critique for the student to write after real errors and corrections are observed; it must be 200-300 words.
- Commit incremental test-script changes. Only commits that modify `.spec.js`, `.spec.ts` or equivalent test scripts count toward the assignment's minimum of eight.

## Output expectations

At the end of a feature iteration, report:

1. Test cases designed, automated and not automated.
2. Files changed.
3. Assertion patterns used.
4. Browser runs and verified report paths.
5. Failures classified as product defects, test defects or environment issues.
6. Human review items still requiring the student's decision.

## Safety and integrity constraints

- Never fabricate tests, test outputs, Git history, bugs, issue links, video recordings or AI audit interactions.
- Never invent a feature selection or an expected result unsupported by the SUT specification.
- Do not commit credentials, tokens, cookies or private user data.
- The student remains responsible for reviewing and understanding all submitted code and evidence.
