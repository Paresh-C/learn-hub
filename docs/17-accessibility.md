## 17. Accessibility (a11y)

- Use **semantic HTML** first (`button`, `nav`, `main`, `label`, `ul`); ARIA is a last resort. Do not use `div onClick` as a button.
- Everything must work with the keyboard: visible focus, logical tab order, no focus traps (except in modals, which must trap and restore focus). Manage focus on route changes.
- Labels for inputs, alt text for images, sufficient color contrast (WCAG AA), do not convey meaning by color alone, respect `prefers-reduced-motion`.
- Announce dynamic changes with `aria-live` or `role='alert'` (errors, toasts).
- Tooling: `eslint-plugin-jsx-a11y`, axe DevTools, `jest-axe` or Playwright axe, and manual checks with a screen reader (NVDA, VoiceOver).
- If your product supports RTL languages (such as Persian), test layout direction with logical CSS properties (`margin-inline-start`, `padding-inline`), `dir` attributes, and mirrored icons.

### Example checking a filter with a keyboard

Open the [reading-list filter exercise](../codes/README.md#try-the-filter-in-a-browser), then work through this check.

1. Press Tab until “Show articles” has focus. Check that the outline is visible.
2. Use the arrow keys to choose Finished. The list should show one article and the status should read “1 article shown.”
3. Choose Unread. Two articles should appear and focus should stay on the select.
4. Repeat with a screen reader and listen for the control name and result counts. The visible article text also says “finished” or “unread,” so color is optional.

If the screen reader gives no update, check whether you are updating the text of the existing `role="status"` element. The example uses a native select to provide keyboard behavior.
