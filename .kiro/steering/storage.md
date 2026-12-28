---
inclusion: auto
name: storage
description: "Use for changes to task persistence, localStorage, saved task fields, sample data or reload behavior."
---

# Saved tasks

Inspect loadTasks and saveTasks in `src/pages/todos/hooks/useTodos.ts` together. The key
`daylist.tasks` holds a JSON array of objects with string id, string title
and boolean done. Keep previously saved lists readable when adding fields.

Test reloads by unmounting and rendering again. Cover an empty array separately
from a missing key. Invalid data should leave the page usable. If writing fails,
keep the change in memory and make the loss of persistence visible.
