---
name: create-component
description: Build or extract a React component with shadcn primitives, typed props and keyboard access. Use for a reusable control or a page-specific interaction.
---

# Build a component

1. Read the caller, [component contracts](../../steering/components.md) and
   [styling guide](../../steering/styling.md). Search the feature and
   `src/components/ui/` for a primitive or component that already fits.
2. Choose the smallest owner. Put a page-only control in its feature's
   `components/` folder. Extract a shared component for multiple consumers.
3. Define a named export and type the props. Keep shared state in the parent.
   Pass intent callbacks such as `onDelete(id)`. Use native semantics through
   shadcn, preserve focus and give icon actions an accessible name.
4. Wire the component into its caller. Verify one keyboard interaction and
   the empty or disabled state in a mirrored test. Check long text at 320px
   when a browser is available. Report unverified visual behavior.
5. Run `bun run check`. Explain the component's owner and public props.
   For a plan-only request, describe the contract without editing files.
