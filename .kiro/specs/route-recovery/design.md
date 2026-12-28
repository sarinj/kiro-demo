# Route recovery design

BrowserRouter owns browser history in src/main.tsx. AppRoutes defines one
RootLayout with an index page and a wildcard sibling. RootLayout renders
the header once and switches its Outlet. NotFoundPage renders a Link
inside a shadcn Button using asChild, giving keyboard users one focus target.

Use MemoryRouter with an unknown initial URL. Follow the named link and
verify the heading changes while the original brand node stays mounted.
A deployed SPA also needs an index.html fallback for deep links.
