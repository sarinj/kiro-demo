---
name: create-page
description: Add a routed React page, connect it to the shared layout and test direct navigation. Use for requests to create a screen or URL.
---

# Add a page

1. Identify the requested URL, heading and primary action. Check
   `src/app/router.tsx` for collisions and a suitable parent. Ask about an
   ambiguity only if it changes visible behavior.
2. Follow [structure](../../steering/structure.md) and [routing](../../steering/routing.md).
   Create the default export in `src/pages/<slug>/<Name>Page.tsx`. Reuse
   existing controls and layout. Keep page state inside the feature.
3. Import the page explicitly in the router. Add the relative child path.
   Preserve the index and wildcard. Add navigation where the request calls for it.
4. Mirror the page under `tests/pages/`. Exercise its primary action and
   an edge case. Extend `tests/app/router.test.tsx` with a MemoryRouter entry
   for the URL and check that the shared header remains visible.
5. Run `bun run check` and report the URL, changed files and verification.
   For a plan-only request, stop before writing and list the proposed paths.

For example, /help maps to `src/pages/help/HelpPage.tsx` and
`tests/pages/help/HelpPage.test.tsx`. The child path is `help`.
