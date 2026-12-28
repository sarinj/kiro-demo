---
inclusion: always
---

# Git conventions

- Inspect `git status --short` before editing. Preserve unrelated changes.
- When creating a branch, use `<type>/<short-kebab-case-topic>`, for example
  `feat/task-filters`. Keep the current branch unless a switch is requested.
- When asked to commit, stage related paths explicitly. Review the staged
  diff, run `git diff --cached --check` and report the latest project checks.
  Keep a behavior change, its tests and any required documentation together.
- Use `type(scope): imperative summary`, for example
  `test(todos): cover duplicate titles`. Choose feat, fix, test, docs,
  refactor or chore. Omit the scope when the change spans the project.
- Commit or push only when requested. Keep secrets and generated output local.
