---
name: audit-accessibility
description: Run a keyboard and accessibility audit of a local screen, including names, focus order, status updates and recovery after removal.
---

# Trace one task without a mouse

Use the Power's isolated Playwright browser on the requested local demo.
Use disposable data only. If the browser is unavailable, inspect source and
label keyboard behavior unverified. Leave files unchanged.

1. Take a browser_snapshot. Identify the page heading, landmark, input names,
   action names and state of each relevant control. Check repeated actions
   in context. A label such as “Delete” may be ambiguous across several rows.
2. Starting at the top, use browser_press_key with Tab and Shift+Tab.
   Record the focus sequence and capture the focus ring with a screenshot.
   Verify focus is visible and can leave each group. Test Enter to submit
   and Space to toggle the focused checkbox.
3. Compare snapshots before and after the interaction. Look for a changed
   accessible state and a meaningful status message. A snapshot alone cannot
   prove what a screen reader announced.
4. Remove only a disposable item you created. Check where focus lands and
   whether the next action is reachable without repeating the entire journey.
5. Report each failure with the starting state, exact key sequence, expected
   focus or name, observed result and a regression assertion. Separate visual
   observations from measured contrast. Avoid claiming full WCAG compliance.
