# Loading a saved reading list

Imagine a reader returns to your app and their saved list will not open. If the app quietly shows an empty list, they may think their articles are gone. It could also overwrite the saved copy the next time it saves.

[readSavedArticles](./reading-list.mts) accepts the text that a browser app could get from `localStorage.getItem('reading-list')`. You can run the example without a browser or any packages.

| What came back from storage | What the app can do |
| --- | --- |
| The key is missing or the list is empty | Show “No saved articles yet.” |
| The text contains a valid list | Show the articles and their reading progress. |
| The text is unreadable or has the wrong shape | Keep the saved copy and show “We couldn't open your saved reading list.” |

`JSON.parse` can read valid JSON with an unexpected shape. For example, `"false"` is a string and `false` is a boolean. The example treats the parsed value as `unknown` and checks each article before returning it. TypeScript lets the caller access `articles` after checking that `status` is `'ready'`.

## Run the examples

From the repository root, use Node.js 24.

```sh
node --test codes/reading-list/reading-list.test.mts
```

[The tests](./reading-list.test.mts) cover opening the app for the first time, restoring a saved list, and handling a damaged copy. Try changing the check for `finished` to accept strings, then rerun the tests. The mixed-list case shows why the type check matters.
