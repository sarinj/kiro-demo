---
name: check-responsive-layout
description: Reproduce mobile overflow, clipped controls and layout regressions at narrow, tablet and desktop viewport widths.
---

# Find the first broken width

Use the Power's isolated Playwright session on the requested local demo.
Keep the same state across resizes. Do not edit source or existing records.

1. Use browser_resize at 320 × 800, 768 × 1024 and 1440 × 900 CSS pixels.
   Wait for the page to settle. Capture a screenshot and browser_snapshot.
2. At each width, use browser_evaluate with this read-only expression.

   ```js
   () => ({
     viewport: document.documentElement.clientWidth,
     content: document.documentElement.scrollWidth
   })
   ```

3. Compare content with viewport. Check each primary action for clipping,
   overlap and visible focus even when both numbers match. Distinguish an
   intentional scroll region from accidental page overflow.
4. In a disposable fixture, repeat with an unbroken 160-character title
   and a completed item. Verify the final row action is visible and usable.
   If a breakpoint fails, narrow the range by resizing between passes.
5. Give a table of width, content width, visible actions and outcome.
   Attach a failing screenshot when available and identify the responsible
   element. Mark untested widths explicitly. Restore the starting viewport.
