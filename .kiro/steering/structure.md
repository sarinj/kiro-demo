---
inclusion: always
---

# Where new code belongs

Use this template when adding a feature. Replace angle brackets with names.
Create only the files and directories the change needs.

```text
src/
  main.tsx
  index.css
  app/
    router.tsx
    layouts/<Name>Layout.tsx
    providers/<Name>Provider.tsx
  pages/<feature-slug>/
    <Feature>Page.tsx
    components/<ComponentName>.tsx
    hooks/use<Name>.ts
    types.ts
    utils.ts
  components/
    ui/<primitive-name>.tsx
    <ComponentName>.tsx
  hooks/use<Name>.ts
  services/<resource-slug>/
  lib/<utility-name>.ts
  types/<domain-name>.ts
tests/
  app/router.test.tsx
  pages/<feature-slug>/
    <Feature>Page.test.tsx
    components/<ComponentName>.test.tsx
    hooks/use<Name>.test.ts
  kiro/
```

## Choose names

Use kebab-case for slugs, primitives and utilities. Use PascalCase for
components and page names. Prefix hooks with `use` followed by a PascalCase
name. For example, a user settings page starts at
`src/pages/user-settings/UserSettingsPage.tsx`. Its form and hook would be
`components/ProfileForm.tsx` and `hooks/useUserSettings.ts` within that folder.

## Choose an owner

- **Application** — Register pages in `src/app/router.tsx` using explicit
  imports. Put shared layout UI and app-wide providers under `src/app/`.
  Follow `routing.md` for route changes.
- **One page** — Keep the default page export at the feature root. Colocate
  its components, UI hooks, types and helpers. Use relative imports within
  the feature.
- **Multiple pages** — Check for existing shared code first. Extract common
  behavior into the matching shared folder when a second page needs it.
  Reserve `src/components/ui/` for shadcn primitives. Import shared code
  through `@/`. Keep shared modules independent of pages and avoid imports
  between page folders.
- **Remote data** — If a feature needs an API, group requests, query hooks
  and mutations by resource under `src/services/`. Page hooks can compose
  these operations with UI state.
- **Tests** — Mirror the source path under root-level `tests/`. Replace
  `src/` with `tests/` and insert `.test` before the extension. Move the test
  with its subject when renaming a feature. Keep harness checks in `tests/kiro/`.

See `src/pages/todos/` and `tests/pages/todos/` for a working pair.
