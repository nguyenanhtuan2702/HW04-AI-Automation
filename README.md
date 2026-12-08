# HW04-AI — Automation Testing

**Student ID:** YOUR_STUDENT_ID  
**Course:** Software Testing  
**Assignment:** HW04-AI — Automation Testing  
**Features:** FR-01 Account registration (Pool A), FR-09 Discount coupons (Pool B), FR-17 Coupon management CRUD (Pool C)  
**Bug reports:** GitHub Issues on the group repo https://github.com/nguyenanhtuan2702/eshop-sut/issues  
**Status:** SUT cloned and analysed; feature-specific tests and execution evidence are not completed yet.

## What's in this workspace

- `assignment/` — original assignment PDF.
- `docs/` — work plan, feature selection, test-case matrix, report and audit templates.
- `automation/` — Playwright JavaScript project scaffold with Chromium, Firefox and WebKit projects.
- `agent-skill/` — reusable workflow skill scaffold for AI-assisted automation.
- `eshop-sut/` — cloned SUT repository will be placed here by the clone script. It is intentionally not bundled or fabricated.

## Start here (Windows PowerShell)

1. Read `docs/WORK_PLAN.md` and `docs/FEATURE_SELECTION.md` (selected features and source-code analysis).
2. Open PowerShell in this folder and run:

   ```powershell
   .\scripts\clone-sut.ps1
   ```

3. Follow `docs/SUT_SETUP.md` to install and run the EShop backend, web frontend and admin frontend.
4. Open a second terminal at `automation/`, copy `.env.example` to `.env`, then fill in test account details locally. Do not commit `.env`.
5. Install Playwright and browser binaries:

   ```powershell
   npm install
   npx playwright install chromium firefox webkit
   ```

6. Replace the skipped placeholders in `automation/tests/pool-a.spec.js`, `pool-b.spec.js`, and `pool-c.spec.js` with the test cases you designed. Store test data in the corresponding JSON files under `automation/test-data/`.
7. Run one feature at a time:

   ```powershell
   npm run test:pool-a
   npm run test:pool-b
   npm run test:pool-c
   ```

   Each command runs its feature against all three configured browser projects and creates a separate HTML report under `automation/reports/`. The report title is configured to include `Run by: YOUR_STUDENT_ID` and an ISO timestamp.

8. Review and use `agent-skill/SKILL.md` on one complete feature; update it based on the real workflow.
9. Follow `docs/COMMIT_PLAN.md` for at least 8 meaningful commits that each modify one or more `.spec.js` test-script files.

## Important boundaries

- This starter does **not** claim any test has passed, any bug has been found, or any report/video has been produced.
- Seed credentials and the data-reset behaviour are documented in `docs/SUT_SETUP.md`.

## Official source

- SUT repository: https://github.com/ttbhanh/eshop-sut
- The assignment PDF is included in `assignment/`.
