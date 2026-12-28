---
inclusion: fileMatch
fileMatchPattern: "src/**/*.tsx"
---

# Component contracts

- Check src/components/ui first. Compose its primitives in the page.
  Put a reusable visual variant in the primitive only when it has shared use.
- Use an interface for plain props and a discriminated union for mutually
  exclusive variants. Type an extracted form handler with React's
  `SubmitEvent<HTMLFormElement>`. Let JSX infer inline event types.
- Give children named callbacks describing intent. TodoItem receives
  `onDelete: (id: string) => void`. The parent decides how the list changes.
  Passing the raw state setter would expose persistence rules to the row.
- Keep a page's default export at its feature root. Use named exports for
  page-only building blocks. Extract a component when it owns a distinct
  interaction, such as TodoForm managing submission and focus.
