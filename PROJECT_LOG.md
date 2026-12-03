# Toolshop Project - Project Log

How to use this file:
- **Current project status** is REWRITTEN each time it changes. Do not append to it.
- "Decision log" keeps only the current day; older entries are archived in `.claude/resources/outputs/decisionLogs.md`.
- The other sections are append-only. Every entry has a date (YYYY-MM-DD) and the reason.
- Keep it short: it is loaded into every session. Do not store passwords, tokens or personal data.

## Current project status
_Last updated: 2026-12-03_

**Done**
- Automation started: Page Objects (`pages/`), fixtures (including users created by API), data-driven users (`data/`), UI and API specs. `api` + `chromium` passed locally (9/9) after fixing review v2 blocker and major findings (not committed yet).
- Repository created on GitHub (https://github.com/jach1986/toolshop_project). Initial commit (`faa7467`) pushed to `main`.
- Skill `testcasedesigner` designed and run on the Login page: scenarios and 27 test cases generated (v1.4, in `.claude/resources/outputs/`). Open points: possible defects SC-018, SC-019, SC-025, SC-027; pending checks SC-001 (account page content), SC-004, SC-006.
- Skill `qatechlead` and `bestPractices.md` designed (two reviews run, see Review log).
- `CLAUDE.md` created.

**In progress**
- Nothing in progress. Next work goes in `feature/<name>` branches.

**Next**
- Review the Login test cases (v1.4) and confirm the expected results marked "to be verified".
- Run `testcasedesigner` on the next Toolshop page.
- Fix the minor findings of review v2.
- Verify the GitHub workflow with a Pull Request to `main` (secrets `TOOLSHOP_PASSWORD` and `TOOLSHOP_API_PASS`).

## Decision log
Only today's decisions live here. On the first update of a new day, move every entry with an older date to the end of `.claude/resources/outputs/decisionLogs.md` (append, oldest first, keep the same format), then add the new entry. History: read that file only when needed.

_No decisions recorded today._

## Lessons learned
- 2026-12-02 | `git branch <name>` fails in a repository with no commits | a branch needs a commit to point to; make an initial commit first.

## Review log
Written by the `qatechlead` skill. Format: `- YYYY-MM-DD | review | verdict, report file, decisions`

- 2026-12-03 | review (changes) | Rejected: one spec does not load, hardcoded password, CI without env variables. Report: `codeReviewFeedback/feedbackCodeReview_2026-12-03_v1.md`.
- 2026-12-03 | review (full) | Rejected: misspelled password variable in CI; v1 blockers fixed. Report: `codeReviewFeedback/feedbackCodeReview_2026-12-03_v2.md`.
