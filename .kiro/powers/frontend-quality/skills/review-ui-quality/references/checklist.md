# UI quality checklist

| Area | Evidence to collect |
| --- | --- |
| First view | Heading, clear primary action, readable labels and initial state |
| States | Empty, populated, invalid input, disabled control and recovery where applicable |
| Keyboard | Forward and reverse focus, visible ring, submit, toggle and focus after removal |
| Semantics | Control names, announced roles, checked state and status text in the accessibility tree |
| Layout | 320px, 768px and 1440px widths, long text, wrapping and reachable actions |
| Behavior | Add, change, reload and remove one disposable record, then check console errors |
| Performance | Trigger, state owner, affected consumers, measured cost or explicit uncertainty |

## Report

Start with route, environment and fixture. For each area use Pass, Fail,
Blocked or Not applicable. Provide one piece of evidence per result.
For failures include severity, reproduction steps, expected and actual
behavior, location and a regression test idea. End with unverified risks.
Avoid sensitive values in excerpts and screenshots.
