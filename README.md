# Daylist · Kiro walkthrough

A small React Router checklist for learning how Kiro gets project context and runs checks.
Start with the [Kiro lab](.kiro/README.md) for three skills, a read-only reviewer,
four hooks and an unfinished feature exercise.
Try the optional [Frontend Quality Power](.kiro/powers/frontend-quality/README.md) for browser and React reviews.
The app uses Vite, TypeScript, Tailwind CSS and shadcn/ui. It saves tasks in
this browser. The five sample tasks appear on first use.

## Start here

Use Bun and a recent Node.js LTS version (22.12+ or 24). From this folder run

```sh
bun install
bun run check
bun run dev
```

Open the URL printed by Vite. Open **this folder** as the workspace in Kiro
IDE 1.x, or run `kiro-cli --v3` in another terminal here. Use the default agent.
Review the local commands before trusting the workspace. In CLI V3,
`/hooks` should list `format-on-create`, `format-on-save`, `validate-steering` and `check-after-task`.

## How the project teaches Kiro

| Inclusion | Files | When to use it |
| --- | --- | --- |
| Always | [Product](.kiro/steering/product.md), [stack](.kiro/steering/tech.md), [folders](.kiro/steering/structure.md), [Git](.kiro/steering/git.md) | A decision nearly every task needs |
| File match | [React principles](.kiro/steering/react-best-practices.md), [components](.kiro/steering/components.md), [styling](.kiro/steering/styling.md) | Editing source, JSX or CSS |
| File match | [Routing](.kiro/steering/routing.md), [testing](.kiro/steering/testing.md) | Changing the URL tree or writing tests |
| Auto | [Storage](.kiro/steering/storage.md) | Topic-specific advice selected by description |
| Manual | [Review](.kiro/steering/review-todos.md) | Run a deliberate review with `/review-todos` |

For a completed [Kiro spec](https://kiro.dev/docs/specs/), follow the
[requirements](.kiro/specs/route-recovery/requirements.md) through the
[design](.kiro/specs/route-recovery/design.md) and [tasks](.kiro/specs/route-recovery/tasks.md)
to the [router test](tests/app/router.test.tsx). Visit `/unknown` and follow the link home.

## A five-minute demo

1. **Start with context.** In a fresh chat ask “Without opening any files, what
   should happen when I delete the last task and reload? Which command checks
   this project?” Expect an empty list and `bun run check`. The always-loaded
   [product](.kiro/steering/product.md), [tech](.kiro/steering/tech.md) and
   [structure](.kiro/steering/structure.md) files supply the basics.
2. **Request a review.** Select `/review-todos` from chat autocomplete.
   [The manual instructions](.kiro/steering/review-todos.md) reference the
   current tests with `#[[file:tests/pages/todos/TodosPage.test.tsx]]`. Expect a read-only review
   and test evidence. Look for the duplicate-title coverage gap.
3. **Trigger a hook.** Ask “Use your file editor to add one regression test
   to tests/pages/todos/TodosPage.test.tsx. Add two tasks with the same title, delete one and
   verify exactly one remains after reload. Leave TodosPage.tsx unchanged.”
   Watch for `format-on-save` in the hook activity. Inspect the new test and
   run `bun run test:all` to reproduce the result.
4. **Try selective context.** Ask “Read src/pages/todos/TodosPage.tsx. How should a new icon-only
   row action work at 320px?” The [UI guide](.kiro/steering/styling.md) matches
   TSX files. In a fresh chat ask “How would you migrate saved tasks to add
   an optional note?” Kiro can select the [storage guide](.kiro/steering/storage.md)
   by its description. Automatic selection depends on the request.
5. **Try a spec task.** Open the [filter exercise](.kiro/specs/add-task-filter/tasks.md)
   in Specs. Review the plan and execute task 1.
   When the task finishes, look for `check-after-task`. Ordinary chat turns
   do not count as spec tasks.

## Where tests belong

Mirror the path after `src/` under `tests/` and insert `.test` before the
extension. For example, [TodosPage](src/pages/todos/TodosPage.tsx) has a
[matching test](tests/pages/todos/TodosPage.test.tsx). The same rule applies
to nested components and hooks. Project checks live in `tests/kiro/`.

## How the hooks work

| Event | Scope | Command |
| --- | --- | --- |
| [PostFileCreate](.kiro/hooks/format-on-create.json) | Kiro creates a file in the same scope as the formatter below | Prettier and Oxlint |
| [PostFileSave](.kiro/hooks/format-on-save.json) | Kiro saves TS, TSX or CSS in src, tests or scripts, or vite.config.ts | [Prettier and Oxlint](scripts/format-on-save.ts) |
| [PostFileSave](.kiro/hooks/validate-steering.json) | Kiro edits a Markdown guide in .kiro/steering | [Steering checks only](tests/kiro/steering.test.ts) |
| [PostTaskExec](.kiro/hooks/check-after-task.json) | Kiro finishes a spec task | `bun run check` |

The shared formatter reads the event from stdin, resolves the saved path inside
the project, runs Prettier on that file and lints TypeScript with Oxlint.
CSS gets formatting only. A missing or out-of-scope path stops the script.
To exercise it locally from the project root, run

```sh
printf '%s' '{"file_path":"src/app/router.tsx"}' | bun run scripts/format-on-save.ts
```

The spec hook checks formatting, lint, tests, types and the build.
`bun run format` formats all project source. `bun run check` checks it.
[Harness tests](tests/kiro/) check steering frontmatter, glob matches,
file references, hook actions, skills and reviewer permissions. These checks complement
testing actual event delivery in Kiro.

**If nothing happens**, start a fresh trusted session from the project root.
Manual editor saves do not fire file hooks. Ask Kiro to edit an existing file
with its file editor. Check that Bun is on the IDE's PATH. Steering file matches
use globs, while hook matchers use regular expressions escaped inside JSON.

## Official references

- [Steering inclusion modes and file references](https://kiro.dev/docs/steering/)
- [Hook JSON schema and command actions](https://kiro.dev/docs/hooks/)
- [Trigger behavior and platform support](https://kiro.dev/docs/hooks/types/)
- [IDE 1.x trigger names and migration](https://kiro.dev/docs/ide/whats-new-v1/hooks/)
