# Recovery, React 19 Form Actions & focus

Design every failure path around what the user can safely do next, preserving
edits, accessible descriptions, and keyboard focus.

- **Actionable failure states**: on optimistic-concurrency conflicts (409/ETag),
  keep edits and show what changed so the user can compare or reload. On
  uncertain writes, state what remains unknown and offer the permitted status
  check or retry. Withdraw inaccessible data on access/identity changes and
  retain drafts only where allowed.
- **React 19 Form Actions reset trap**: when a function `action`, `formAction`,
  or `useActionState` resolves with validation errors, React resets uncontrolled
  fields to their defaults. Control the inputs or return submitted values as new
  defaults, and assert the submitted values survive after the error renders.
- **Field associations & live regions**: wire per-instance `useId()` across
  `htmlFor`, `aria-describedby`, and `aria-invalid`. Preserve hints and unrelated
  field errors while editing one field, reevaluate dependent fields together, and
  reveal hidden sections before focusing an invalid field. Keep raw server
  errors, diagnostics, and secrets out of user copy, and emit one live-region
  announcement per event (`role="alert"` for urgent failures, `role="status"` for
  passive updates).
- **Native semantics through wrappers**: trace accessible names, refs,
  `type="button"` on non-submit buttons inside forms, and pointer/Enter/Space
  handlers all the way through custom wrappers to the native element; name
  icon-only buttons by action in context.
- **Modal dialogs & keyboard recovery**: give modal dialogs an accessible name,
  focus trap (initial focus plus Tab / Shift+Tab containment), `inert`
  background, Escape handling, explicit close control, and focus return. If
  closing must wait on an async operation, explain why and preserve keyboard
  recovery even if the request stalls.
- **Explicit focus restoration**: separate failure and success targets — after
  failed deletion the trigger still exists, whereas after success focus moves to
  a surviving row or logical next action (a shared focus call in `finally` hides
  this difference). Move focus explicitly when jumping to a form or section
  (scrolling alone does not move focus). Assert the exact landing target and next
  Tab stop: `not.toHaveFocus()` alone passes falsely when focus falls to
  `document.body`.

Worked example (open only if wiring useId, aria-describedby, and aria-invalid): [Field associations](examples/recovery.md).
