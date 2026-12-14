# Practice code

The handbook chapters walk through decisions a team might make while building a reading list. These exercises let you see the results in code. The Node examples use built-in tools and the browser exercise opens directly from disk.

## JavaScript and TypeScript

| Exercise | What to try | Handbook chapter |
| --- | --- | --- |
| [Load a saved list](./reading-list/README.md) | Compare a first visit with a saved list that contains broken JSON | [TypeScript](../docs/7-typescript-practices.md), [error handling](../docs/14-error-handling.md) |
| [Filter and reset the view](./reading-filters/reading-filters.mts) | Restore a filter from the URL, derive visible rows, and trace a reducer action | [Clean code](../docs/10-clean-code-modern-fast-agile.md), [MV patterns](../docs/13-mv-star-patterns.md) |
| [Save progress](./reading-progress/reading-progress.mts) | Repeat a save and check that another reader's entry keeps its previous state | [Security](../docs/18-security.md), [system design](../docs/20-system-design-concepts.md) |
| [Adapt a v1 article](./legacy-articles/legacy-articles.mts) | Map older fields into the type used by the current view | [Legacy code](../docs/22-legacy-code-technical-debt-disposable-code.md) |

The save example works on an in-memory array and models a handler called after session verification. Each test starts with fresh entries. The legacy adapter accepts a decoded v1 record so the example can focus on the field mapping.

### Run the Node examples

Use Node.js 24 and run these commands from the repository root.

```sh
node --test codes/*/*.test.mts
node --test codes/reading-filters/reading-filters.test.mts
```

Start by running all tests. Then try changing the fallback in `parseFilter` to `'unread'` in a scratch copy. Rerun the filter tests and see what would happen to someone opening an old bookmark. The tests execute TypeScript with Node. Use a TypeScript checker for static checking.

## Try the filter in a browser

Open `codes/accessible-filter/index.html` in a browser. Use Tab to reach “Show articles.” Choose Finished to see one result, then choose Unread to see two. The focus outline stays on the control and the result count updates below it. Read the [HTML source](./accessible-filter/index.html) alongside the [accessibility chapter](../docs/17-accessibility.md).

## Check a file size budget

The [budget script](./asset-budget/check-asset-budget.mjs) measures the gzipped size of a file and returns a failing exit status when it exceeds the budget. The browser exercise makes a small, ready-to-use practice file.

```sh
node codes/asset-budget/check-asset-budget.mjs codes/accessible-filter/index.html 4096
node codes/asset-budget/check-asset-budget.mjs codes/accessible-filter/index.html 64
```

The first command passes and the second fails with exit status 1. In a real build, point the script at the emitted asset and set a budget from your baseline. See the [performance chapter](../docs/16-performance.md) for what to measure alongside transfer size.
