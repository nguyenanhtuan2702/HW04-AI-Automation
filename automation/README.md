# Playwright Automation Project

## Install

```powershell
Copy-Item .env.example .env
npm install
npx playwright install chromium firefox webkit
```

Edit `.env` with the local URLs and verified test credentials. Never commit `.env`.

## Run

Start EShop first (see `../docs/SUT_SETUP.md`), then:

```powershell
npm run test:pool-a
npm run test:pool-b
npm run test:pool-c
```

Each feature command selects the matching spec and runs it on all three Playwright projects. `pool-c` defaults to the admin web URL; `pool-a` and `pool-b` default to the user web URL. Every invocation creates a timestamped HTML report folder.

## Current state

The three spec files contain skipped placeholders only. No feature-specific test cases have been authored or executed. Fill feature selection from HW02 first, then implement and review at least 12 cases per feature using the external JSON files.
