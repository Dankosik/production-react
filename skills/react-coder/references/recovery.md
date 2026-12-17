# Recovery, React 19 form actions & focus management

What can the user do after failure? Preserve the information needed for the next action. For an **optimistic concurrency / version conflict** (e.g. 409/ETag), keep edits and show what changed so the user can compare or reload. For an uncertain write, explain what remains unknown and offer the permitted status check or retry. Withdraw inaccessible data on access or identity changes. Retain drafts only where allowed.

## Form validation & React 19 Form Actions

In **React 19 Form Actions** (`useActionState`, `action`, `formAction`), a function action can resolve with validation errors and React then [resets uncontrolled fields to their defaults](https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action). Control the inputs or return submitted values as new defaults, and verify their contents after the error appears.

Each instance needs its own `useId()` associations (`htmlFor`, `aria-describedby`, `aria-invalid`). Keep the hint and unrelated errors when editing. Reevaluate dependent fields together. Reveal hidden sections before focusing an invalid field. Keep raw server errors, diagnostics and secrets out of descriptions. Avoid repeated announcements from overlapping **live regions** (`role="alert"` vs `role="status"`).

Use native links for navigation and buttons for actions. Handle submission on the form. Give secondary buttons `type="button"` unless the primitive supplies it. Trace accessible names, refs and handlers through wrappers. Name icon buttons by action in context. Check pointer, Enter and Space behavior where applicable.

## Focus trap & focus restoration

A [modal dialog](https://www.w3.org/TR/wai-aria-1.2/#aria-modal) needs an accessible name, a **focus trap** and an **`inert` background**. Check the [APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for initial focus, Tab and Shift+Tab containment, Escape, an explicit close control and focus return. If closing must wait, explain why and preserve [keyboard recovery](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) even if the request stalls.

Handle **focus restoration** explicitly: after failed deletion, the trigger may still exist; after success, move focus to a surviving row or logical next action. A shared focus call in `finally` can hide this difference. “Focus left Delete” also passes when focus falls to `document.body`—assert the actual target and next Tab. When jumping to a form or section, test every entry mode or tab and move focus explicitly—scrolling alone does not move focus.

Worked example (open only if wiring `useId`, `aria-describedby` and `aria-invalid`): [Field associations](recovery-focus.md).

[React useId](https://react.dev/reference/react/useId) · [Gutenberg review](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3861146662) · [Agreed targets](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3862605603) · [Weak assertion](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3870044126)
