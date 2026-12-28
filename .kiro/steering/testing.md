---
inclusion: fileMatch
fileMatchPattern: ["tests/**/*.test.tsx", "tests/**/*.test.ts"]
---

# Test observable behavior

Mirror `src/` inside `tests/`. For example, test
`src/pages/todos/TodosPage.tsx` in `tests/pages/todos/TodosPage.test.tsx`.
Import the page through `@/pages/todos/TodosPage`. Keep Node-based Kiro
checks in `tests/kiro/` with the Vitest node environment directive.

Use Vitest and Testing Library
for UI. Create userEvent per test, await interactions and query by role and
accessible name. Assert the visible outcome. Leave the implementation free
to change.

```tsx
await user.click(screen.getByRole('button', { name: 'Clear completed' }))
expect(screen.queryByRole('checkbox', { checked: true })).toBeNull()
```

- Cover a typical flow and a relevant edge case. Verify the precondition
  before asserting removal so an already empty page cannot pass by accident.
- Clean up rendered trees, storage and spies after each test. For reload
  cases, remount before clearing storage. Use MemoryRouter for navigation.
- Run `bun run test:all`. A failing regression should describe the user-visible
  problem. Fix the cause and keep the assertion meaningful.
