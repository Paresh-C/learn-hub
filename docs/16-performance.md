## 16. Performance

- **Measure first:** Lighthouse, WebPageTest, Chrome Performance panel, React Profiler, and Core Web Vitals (LCP, INP, CLS) from real users.
- **Bundle size:** analyze with a visualizer (`rollup-plugin-visualizer` for Vite, `source-map-explorer`, or `@next/bundle-analyzer`). Code-split routes with `React.lazy` and dynamic imports. Replace heavy libraries (moment with dayjs or Intl). Watch for whole-library imports; prefer ES module builds (`lodash-es`).
- **Images and fonts:** modern formats (WebP, AVIF), correct sizes, lazy loading, priority for the LCP image, `font-display: swap`, subset fonts.
- **Lists:** virtualize long lists (TanStack Virtual, react-window); paginate or infinite-scroll server data.
- **Re-renders:** colocate state, split contexts, select narrowly with `useAppSelector` and `selectFromResult`, memoize expensive selectors. Do not memoize everything; profile.
- **Interactions:** debounce and throttle expensive handlers; use `startTransition` or `useDeferredValue` for heavy updates.
- **Network:** cache with RTK Query, prefetch likely navigation, compress (Brotli), use HTTP caching and a CDN, avoid request waterfalls.
- **Budgets in CI:** `size-limit` or Lighthouse CI so regressions are caught in MRs.

### Example setting a size budget after measuring

A preview adds client-side search, and the initial JavaScript download grows. First record a few comparable cold loads with the same browser, network settings, and route. Look at which requests are in the initial load and which are only needed after opening search.

Suppose the previous entry file was 92 KiB after gzip. The team gives it a 100 KiB budget and tests the built file with this command. Replace the filename with your actual build output.

```sh
node codes/asset-budget/check-asset-budget.mjs dist/assets/reading-list.js 102400
```

If deferring search makes the file fit, measure the cold-load experience again. Check the first opening of search as well. A smaller entry file and a slow first search can happen together. [Run the budget checker on its practice file](../codes/README.md#check-a-file-size-budget).
