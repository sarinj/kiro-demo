---
name: write-tests
description: Add Vitest regression tests or cover missing React behavior. Use for a failing scenario, edge case or test coverage request.
---

# Write a regression test

1. Read the behavior, existing tests and [testing conventions](../../steering/testing.md).
   Identify an observable precondition, action and outcome. Distinguish a
   requested behavior from what the code happens to do today.
2. Map the source path to `tests/` with the same directories and a `.test`
   suffix. Extend the existing file where possible. Use MemoryRouter when the
   subject reads routing context. Seed deterministic data for persistence tests.
3. Use accessible queries and await user interactions. Check the precondition,
   then the outcome. For persistence, unmount and render again before cleanup.
4. Run `bun run test:all <test-file>` with the actual path. For a reproduced
   defect, record the failure. Change production code only when the request
   includes a fix. Preserve a useful failing assertion on a tests-only request.
5. Run `bun run check` and summarize coverage, results and any remaining gap.

Example scenario: add two tasks named Tea, delete the first, reload and verify
exactly one Tea row remains. Identify rows by their controls, not CSS classes.
