---
inclusion: fileMatch
fileMatchPattern: ["src/**/*.tsx", "src/**/*.css"]
---

# Task controls

Use Button, Checkbox and Input from `@/components/ui`.
Compose conditional Tailwind classes with `cn`.

- Preserve keyboard submission and return focus to the field after adding.
- Use a visible label or an accessible name for every control. Include the
  task title in the name of each icon-only row action.
- Keep focus rings visible. Communicate completion with the checked state
  and a line through the title.
- At 320px wide, long unbroken titles must wrap without hiding the delete button.
