---
name: verify-browser-flow
description: Run a Playwright smoke test of a local user journey and verify visible state across navigation or reload without editing application code.
---

# Verify a browser journey

Use the Power's Playwright server in an isolated session. Use only the
requested local app on localhost or 127.0.0.1 port 5173. Stop on unexpected
redirects. Never use real credentials or alter shared backend records.

1. Use browser_navigate and browser_snapshot. Record the initial URL, heading
   and state. If the app is unreachable, report the URL and stop.
2. Choose a unique disposable marker. Use browser_type with the current
   textbox reference, then browser_press_key for Enter. Assert exactly one
   matching item exists. Refresh snapshot references after each state change.
3. Use the matching control to change the new item. Assert its state, revisit
   the URL in the same session and check whether the expected state persisted.
4. Remove only the marker item. Confirm the initial count is restored and
   inspect browser_console_messages for new errors. Close the isolated browser.
5. Return ordered steps with expected and observed results. If blocked,
   record the first failing step, a snapshot excerpt and what remains unknown.

For Daylist use “New task”, check the new checkbox, revisit /, then choose
“Delete <marker>”. Avoid Clear completed because other rows may be checked.
