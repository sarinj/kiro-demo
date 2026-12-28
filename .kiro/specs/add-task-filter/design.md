# Derive the view from the URL

In TodosPage read `filter` with React Router's useSearchParams. Normalize the
value to `'all' | 'active' | 'completed'`. Clone current search parameters when
updating the filter. Push each change so browser Back restores the previous view.

Compose a page-owned TaskFilter with shadcn Buttons in a labeled group.
Use aria-pressed and a visible selected style. Keep controls visible in empty
views so users can switch back. Verify that the group fits at 320px.

Derive visibleTasks during render from the full useTodos result. Only the row
mapping and filtered empty state use visibleTasks. Keep counts and mutations
on the original list. Leave the saved schema and useTodos unchanged.

Wrap direct TodosPage renders in a MemoryRouter in the existing mirrored test.
Use a mixed fixture with one open and one finished task. Check selection by
accessible name and pressed state. Use navigation or a location probe to test
URL updates, including an unrelated query parameter.
