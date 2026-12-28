---
inclusion: fileMatch
fileMatchPattern: ["src/**/*.tsx", "src/**/*.ts"]
---

# React decisions for this client app

## Keep renders predictable

- Render from props, state and context. Keep network calls, storage writes,
  random IDs and DOM mutations out of render and state updater functions.
  StrictMode can run render and initializers more than once.
- Call hooks unconditionally at the top of a component or custom hook.
  Define components at module scope so a parent render preserves child identity.
- Use a stable record ID as the key. Duplicate titles are valid and new tasks
  enter at the top, so titles and array positions both break row identity.
- Keep a single owner for each value. In TodosPage, call useTodos once and
  pass tasks and callbacks down. Each additional call creates independent state.

## Decide where logic belongs

| Question | Where it belongs | Example |
| --- | --- | --- |
| Can existing data answer it? | Calculate during render | remaining count |
| Did a user action cause it? | Event handler | create an ID on submission |
| Is it a DOM handle? | Ref | focus the input after adding |
| Must a subscription follow a changing value? | Effect with cleanup | subscribe and unsubscribe to a browser event |

```tsx
const completed = tasks.filter(task => task.done).length
const remaining = tasks.length - completed
```

Storing either count in state would require another update for every task
change. For real effects, include all reactive dependencies and verify setup
and cleanup under StrictMode.

## Keep updates reliable

- Replace changed objects and arrays with map, filter or spread. Preserve
  references for untouched rows. Use a pure functional updater when queueing
  changes that depend on pending state, e.g. `setCount(n => n + 1)`.
- Pass an initializer for expensive initial reads, e.g. `useState(loadTasks)`.
  It must be safe to repeat. Persist a change once from the user action.
- Keep form drafts close to the input. TodoForm can read its uncontrolled
  field on submit because no other UI depends on each keystroke.

## Spend work where it matters

- Import local modules directly. Consider lazy loading large optional screens
  when bundle measurements justify it. Keep the small initial route eager.
- Profile slow interactions before adding memo, useMemo or useCallback.
  Simple counts are cheap. Keep text input updates urgent.
- If a feature introduces requests, start independent reads together,
  share identical requests and handle stale responses, failure and loading.
  This local checklist needs no data-fetching library.
