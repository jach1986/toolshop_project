# Decision Logs (history)

Cumulative archive of the decisions that were moved out of `PROJECT_LOG.md`.
- Append-only: never delete or rewrite old entries, never overwrite this file.
- Entries are added at the end, oldest first, in the same format used in `PROJECT_LOG.md`: `- YYYY-MM-DD | decision | reason`.
- This file is NOT imported in `CLAUDE.md`. Read it only when the history is needed.

## Archived decisions

- 2026-12-02 | Test cases and scenarios are written in English, Gherkin format only | consistent language for the QA documentation.
- 2026-12-02 | Code review reports are written in Spanish | decided by the project owner for now.
- 2026-12-02 | Test files use versions v1, v1.1 ... v1.9, then v2; a new file per change, nothing is overwritten | keeps history and traceability.
- 2026-12-02 | Scenarios file and test cases file share the same date and version | one version identifies a complete, coherent set.
- 2026-12-02 | The project uses the Page Object Model | expected to grow, so UI logic must live in `pages/`.
- 2026-12-02 | Skills discover files on every run, they do not rely on a fixed folder list | the project structure will keep changing.
- 2026-12-02 | This log is `PROJECT_LOG.md` and is imported from `CLAUDE.md` | `MEMORY.md` was avoided to not confuse it with Claude Code's own memory.
