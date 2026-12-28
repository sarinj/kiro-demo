# Learn Kiro with Daylist

Open the repository root in Kiro IDE 1.x or CLI V3. Run `bun install` and
`bun run check` there first. Review [the commands](hooks/) before trusting
the workspace. Use the default agent for the skills and spec exercise.

## Pick the right feature

| Goal | Start here | What to observe |
| --- | --- | --- |
| Set a convention | [Steering](steering/structure.md) | The rules apply across requests. |
| Repeat a workflow | [Skills](skills/) | Select a slash command or describe a matching task. |
| Automate a check | [Hooks](hooks/) | An agent edit or completed spec task runs a local command. |
| Limit tool access | [Reviewer](agents/reviewer.json) | Only read tools are available. |
| Implement a change in stages | [Specs](specs/add-task-filter/tasks.md) | Each task cites the requirements it covers. |
| Package a reusable toolkit | [Frontend Quality Power](powers/frontend-quality/README.md) | Install five review skills with an isolated Playwright browser. |

## Try it without changing files

1. Ask “Where would a profile page and its test live?” Look for matching
   `src/pages/profile/` and `tests/pages/profile/` paths. Compare with
   [the folder template](steering/structure.md).
2. Select [`/create-page`](skills/create-page/SKILL.md) and enter “Plan only.
   Add a Help page at /help. List the route and test files.” Check that the
   proposed route preserves both the index and the wildcard.
3. Select [`/create-component`](skills/create-component/SKILL.md) and enter
   “Plan only. Extract a progress indicator from TodosPage. Describe its props.”
   Look for a page-owned component that receives counts.
4. Select **reviewer** in the agent picker or launch
   `kiro-cli --v3 chat --agent reviewer`. In CLI, check `/tools` for the
   read tag. Ask “Inspect src/pages/todos and tests/pages/todos for duplicate
   title handling. Separate defects from gaps in coverage.”
   This agent cannot run tests. For a review that runs Vitest, switch to
   the default agent and select [`/review-todos`](steering/review-todos.md).

## Make one change

Select [`/write-tests`](skills/write-tests/SKILL.md) with the default agent.
Ask “Add a test that deletes one of two tasks named Tea and verifies that
one survives a reload. Change only the test.” Inspect the diff and test
result. The formatter runs on Kiro file creation and saves. Manual editor
saves do not trigger it. A steering edit runs just the steering tests.

## Execute a spec task

Compare the [completed routing example](specs/route-recovery/tasks.md)
with the open [filter requirements](specs/add-task-filter/requirements.md)
and [design](specs/add-task-filter/design.md). Open
[the filter tasks](specs/add-task-filter/tasks.md) in Specs and run task 1.
Check `/?filter=active` and `/?filter=completed` against a mixed list. The
progress count should stay constant. The buttons arrive in task 2.

Look for `check-after-task` and inspect its output. Executing a spec task
triggers that hook. Asking about the spec in a regular chat does not.
Follow [the Git conventions](steering/git.md) when saving an exercise.

## Verify the setup

Run these from the project root.

```sh
bun run test:all tests/kiro
kiro-cli agent validate --path .kiro/agents/reviewer.json
kiro-cli agent list
```

Start a fresh trusted session after configuration changes. In CLI V3 use
`/hooks` to inspect the four hooks and type `/` in the default agent to
find the skills. The tests check local files and configuration. Use a real
agent edit to verify event delivery.

Read more in the official [skills guide](https://kiro.dev/docs/skills/),
[agent reference](https://kiro.dev/docs/custom-agents/configuration-reference/)
and [specs guide](https://kiro.dev/docs/specs/).
