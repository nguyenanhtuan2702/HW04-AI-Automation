# Git Commit Plan — 8 test-script commits required

The assignment counts only commits that modify `.spec.js`, `.spec.ts` or equivalent test-script files. README-only, report-only, PDF-only and data-only commits do not count toward the minimum.

Use these as a sequence, not as fake/prewritten commit history. Every commit must contain real incremental test-script changes and should be made after reviewing the code.

| # | Suggested commit message | Required test-script change |
|---:|---|---|
| 1 | `test(pool-a): add initial positive scenarios` | Add reviewed Pool A positive test cases |
| 2 | `test(pool-a): cover validation and negative paths` | Add Pool A invalid-input/negative cases |
| 3 | `test(pool-a): add boundary and edge scenarios` | Add Pool A edge/boundary cases |
| 4 | `test(pool-b): add core workflow scenarios` | Add reviewed Pool B happy-path tests |
| 5 | `test(pool-b): cover invalid and boundary states` | Add Pool B negative/edge cases |
| 6 | `test(pool-c): add admin workflow scenarios` | Add reviewed Pool C positive tests |
| 7 | `test(pool-c): add access-control and validation cases` | Add Pool C negative/security/validation cases where in scope |
| 8 | `test: stabilize selectors and assertions across browsers` | Make real improvements to one or more `.spec.js` scripts |

Check each commit before relying on it:

```powershell
git show --stat --oneline HEAD
git show --name-only --format= HEAD
```

At least one changed path in each counted commit must be a test-script file. Keep the public repository history intact and export the real log with:

```powershell
git log --oneline --decorate --stat > docs/GIT_COMMIT_LOG.txt
```
