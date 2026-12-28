---
inclusion: fileMatch
fileMatchPattern: ["src/main.tsx", "src/app/**/*.tsx", "src/pages/**/*Page.tsx"]
---

# Change the URL tree

1. Create the page under src/pages and import it explicitly in
   `src/app/router.tsx`. The single BrowserRouter lives in main.tsx.
2. Add a relative child to the shared layout. For example, a requested
   archive screen would use `{ path: 'archive', element: <ArchivePage /> }`.
   Keep the index route for / and the wildcard for unknown paths.
3. Render child pages through Outlet. Keep page state out of RootLayout.
   Use Link for navigation and a button for actions. Use search parameters
   for filters that users should be able to bookmark.
4. Exercise direct entry and navigation with MemoryRouter in
   `tests/app/router.test.tsx`.
   Verify the fallback still works. Browser history routing requires the host
   to serve index.html for unknown application paths.

Current route tree

#[[file:src/app/router.tsx]]
