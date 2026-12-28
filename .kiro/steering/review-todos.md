---
inclusion: manual
---

# Review the checklist

Perform a read-only review of src/pages/todos/ against the
product rules. Run `bun run test:all`. Do not edit files.

1. Trace what happens when two tasks share the same title and one is deleted.
2. Check whether clearing the final completed task survives a reload.
3. Check keyboard submission and the accessible name of each row action.
4. Check react-best-practices.md for state duplication, unstable keys and effect misuse.

Give a short table with the scenario, evidence and verdict. Distinguish
automated coverage from code inspection. Report one missing regression test
if you find a gap. Include the test result or the reason it could not run.

Current regression tests

#[[file:tests/pages/todos/TodosPage.test.tsx]]
