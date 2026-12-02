# Toolshop Project - Project Log

How to use this file:
- **Current project status** is REWRITTEN each time it changes. Do not append to it.
- "Decision log" keeps only the current day; older entries are archived in `.claude/resources/outputs/decisionLogs.md`.
- The other sections are append-only. Every entry has a date (YYYY-MM-DD) and the reason.
- Keep it short: it is loaded into every session. Do not store passwords, tokens or personal data.

## Current project status
_Last updated: 2026-12-02_

**Done**
- Repository created on GitHub (https://github.com/jach1986/toolshop_project), no commits pushed yet.
- Skill `testcasedesigner` designed (not yet run on a real page).
- Skill `qatechlead` and `bestPractices.md` designed (no code review run yet).
- `CLAUDE.md` created.

**In progress**
- Project setup: first commit, remote connection and first push.

**Next**
- Run `testcasedesigner` on a first Toolshop page.
- Create `pages/`, `.env.example` and set `baseURL` in `playwright.config.ts`.
- Run the first code review with `qatechlead`.

## Decision log
Only today's decisions live here. On the first update of a new day, move every entry with an older date to the end of `.claude/resources/outputs/decisionLogs.md` (append, oldest first, keep the same format), then add the new entry. History: read that file only when needed.

- 2026-12-02 | Test cases and scenarios are written in English, Gherkin format only | consistent language for the QA documentation.
- 2026-12-02 | Code review reports are written in Spanish | decided by the project owner for now.
- 2026-12-02 | Test files use versions v1, v1.1 ... v1.9, then v2; a new file per change, nothing is overwritten | keeps history and traceability.
- 2026-12-02 | Scenarios file and test cases file share the same date and version | one version identifies a complete, coherent set.
- 2026-12-02 | The project uses the Page Object Model | expected to grow, so UI logic must live in `pages/`.
- 2026-12-02 | Skills discover files on every run, they do not rely on a fixed folder list | the project structure will keep changing.
- 2026-12-02 | This log is `PROJECT_LOG.md` and is imported from `CLAUDE.md` | `MEMORY.md` was avoided to not confuse it with Claude Code's own memory.

## Lessons learned
- 2026-12-02 | `git branch <name>` fails in a repository with no commits | a branch needs a commit to point to; make an initial commit first.

## Review log
Written by the `qatechlead` skill. Format: `- YYYY-MM-DD | review | verdict, report file, decisions`
