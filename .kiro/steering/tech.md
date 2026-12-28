---
inclusion: always
---

# Development loop

Use Bun and bun.lock. Run `bun install` after dependency changes and
`bun run dev` to start Vite. The stack is React, TypeScript, React Router,
Tailwind CSS and shadcn/ui.

- Follow react-best-practices.md for components and hooks. Add or update
  a user-facing test when behavior changes.
- Kiro source creation and edits trigger Prettier on the changed file and Oxlint for TS/TSX.
  Both the save hook and `bun run lint` fail on warnings. See `.oxlintrc.json`
  for Hook dependencies, accessibility, import and Vitest rules. Fix the
  cause of diagnostics and keep per-save work short.
- Steering edits run only `tests/kiro/steering.test.ts`.
- Run all tests with `bun run test:all`. At the end of a change
  verify `bun run check` passes. It checks formatting, lint, tests, types
  and the production build. Reuse a successful post-task check when current.
  Report failures or skipped checks.
