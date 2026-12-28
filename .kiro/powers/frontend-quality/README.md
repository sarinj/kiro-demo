# Frontend Quality Power

This self-contained [Kiro Power](https://kiro.dev/docs/powers/create/)
packages five review skills and a Playwright MCP server. Kiro uses the
[keywords](plugin.json) to activate the installed Power. The package is
optional and lives outside the workspace skill directory.

## Install locally

Use Kiro CLI V3, Node.js with npx and Google Chrome. Review
[mcp.json](mcp.json) before installing. From the repository root run

```sh
kiro-cli powers install "$PWD/.kiro/powers/frontend-quality"
bun run dev --port 5173 --strictPort
```

If Daylist already runs on port 5173, reuse it. In another terminal open a
fresh `kiro-cli --v3` session at the project root. Use the default agent.
The project's read-only reviewer explicitly disables Powers.

Installation copies the package into your user profile. Switching branches
does not remove it. To uninstall, run `kiro-cli powers uninstall frontend-quality`.
After editing the package, uninstall and reinstall to refresh that copy.

## Try one prompt at a time

| Skill | Example request |
| --- | --- |
| [Accessibility](skills/audit-accessibility/SKILL.md) | Run a keyboard audit on http://localhost:5173. Where does focus go after deleting your test task? |
| [Responsive layout](skills/check-responsive-layout/SKILL.md) | Check mobile overflow at http://localhost:5173 with a long task at 320, 768 and 1440px. |
| [React performance](skills/review-react-performance/SKILL.md) | Review React performance in src/pages/todos. Does typing in the form update the list? |
| [Browser flow](skills/verify-browser-flow/SKILL.md) | Run a Playwright smoke test on http://localhost:5173. Add a task, check it, reload and remove only that task. |
| [UI checklist](skills/review-ui-quality/SKILL.md) | Run a frontend quality review of http://localhost:5173. Report evidence and skipped checks. |

For the smoke test expect one new row, a checked checkbox after reload and
the original count after cleanup. Check tool activity for browser calls.
A source-only assessment cannot confirm browser behavior.

## Browser scope

The first run uses npx to fetch a pinned version of
[Playwright MCP](https://github.com/microsoft/playwright-mcp). It launches
headless Chrome with a temporary profile and blocks service workers. The
request allowlist targets localhost and 127.0.0.1 on HTTP port 5173. It
does not isolate redirects or backend data. Use a disposable local fixture
and avoid real credentials. Keep screenshots and logs out of commits.

For another project copy this directory, adjust the origins and flow examples
to its development server and install the copy. The skills need no Daylist
imports. Static React review works without a running browser.
