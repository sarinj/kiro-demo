---
name: review-ui-quality
description: Conduct a frontend quality review before release, combining a UI quality checklist, keyboard checks, responsive evidence and React inspection.
---

# Review a screen

Scope the review to one named screen and its primary user journey. Read
[the checklist](references/checklist.md). Use the isolated Playwright tools
only on a local demo with disposable data. Keep application files unchanged.

1. Capture the route and starting state. Exercise the main action and one
   recoverable edge case. Check the final visible result after reload.
2. Repeat the critical path with keyboard input and inspect accessible names.
   Compare a narrow screenshot with a desktop screenshot.
3. Inspect the source for the cause of each reproduced problem. Label
   performance suspicions separately unless backed by measurements.
4. Use the report format in the checklist. Prioritize blocked actions and
   data loss. Include evidence for passes and explain skipped checks.
   If only source is available, identify the review as static.
