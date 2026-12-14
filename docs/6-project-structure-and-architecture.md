## 6. Project structure and architecture

- **Organize by feature/domain, not by file type.** Prefer `features/checkout/{components,hooks,api,types}` over giant top-level `components/`, `hooks/`, `utils/` folders.
- Separate **shared/UI primitives** (design system) from **feature code** from **app/routing code**.
- Enforce dependency direction: features may import shared code, but not each other's internals. Tools: `eslint-plugin-boundaries`, `dependency-cruiser`, or Nx module boundaries.
- Use **barrel files (`index.ts`) sparingly**; they can hurt tree-shaking and slow builds.
- Use **path aliases** (`@/features/...`) instead of `../../../`.
- Colocate tests, styles and stories with the component.
- For larger systems, consider a **monorepo** (pnpm workspaces, Turborepo, Nx) with shared packages.
- A sensible layout:

```
src/
  app/            store setup, providers, router
  features/
    auth/
      api/        RTK Query endpoints (injectEndpoints)
      components/
      hooks/
      slice.ts    only if real client state
      types.ts
  shared/
    ui/           Button, Input, Modal
    lib/          pure helpers
    hooks/
  pages/ or routes/
```

### Example deciding where reading-list code belongs

```text
src/
  app/reading-list/page.tsx
  features/reading-list/
    ReadingList.tsx
    reading-filters.ts
    reading-filters.test.ts
    reading-api.ts
  shared/ui/Button.tsx
```

The route renders the feature. `ReadingList.tsx` gets its data through `reading-api.ts` and uses `reading-filters.ts` to decide what to show. The feature can import the shared button. The button receives an `onClick` prop and has no reason to know what a saved article is.

When a colleague asks where to add “Show unfinished,” start with the filter and its neighboring test. The browser layout and HTTP client can use the same domain rules without pulling each other into their tests.
