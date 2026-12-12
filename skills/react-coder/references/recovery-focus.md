# What can the user do after failure?

Preserve the information needed for the next action. For a version conflict, keep edits and show what changed so the user can compare or reload. For an uncertain write, explain what remains unknown and offer the permitted status check or retry. Withdraw inaccessible data on access or identity changes. Retain drafts only where allowed.

## Can the user correct the input?

A function `action` or `formAction` can resolve with validation errors. React then [resets uncontrolled fields to their defaults](https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action). Control the inputs or use submitted values as new defaults. Check their contents after the error appears.

```tsx
import { useId } from "react";

type FieldProps = {
  readonly label: string;
  readonly value: string;
  readonly hint?: string;
  readonly error?: string | undefined;
  readonly onChange: (value: string) => void;
};

export function TextField({ label, value, hint, error, onChange }: FieldProps) {
  const id = useId();
  const description = [
    hint && id + "-hint",
    error && id + "-error",
  ].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={description || undefined}
        onChange={event => onChange(event.currentTarget.value)}
      />
      {hint && <p id={id + "-hint"}>{hint}</p>}
      {error && <p id={id + "-error"}>{error}</p>}
    </div>
  );
}
```

Each instance needs its own associations. Keep the hint and unrelated errors when editing. Reevaluate dependent fields together. Reveal hidden sections before focusing an invalid field. Keep raw server errors, diagnostics and secrets out of descriptions. Avoid repeated announcements from overlapping live regions.

Use native links for navigation and buttons for actions. Handle submission on the form. Give secondary buttons `type="button"` unless the primitive supplies it. Trace names, refs and handlers through wrappers. Name icon buttons by action in context. Check pointer, Enter and Space behavior where applicable.

## Where does focus go?

A [modal dialog](https://www.w3.org/TR/wai-aria-1.2/#aria-modal) needs an accessible name and an inert background. Check the [APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for initial focus, Tab and Shift+Tab containment, Escape, an explicit close control and focus return. If closing must wait, explain why and preserve [keyboard recovery](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) even if the request stalls.

After failed deletion, the trigger may still exist. After success, choose a surviving row or logical next action. A shared focus call in `finally` can hide this difference. “Focus left Delete” also passes when focus falls to the body. Check the actual target and next Tab. For a jump to a form, try both amount and plan modes. Scrolling alone cannot move focus.

[React useId](https://react.dev/reference/react/useId) · [Gutenberg review](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3861146662) · [Agreed targets](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3862605603) · [Weak assertion](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3870044126)
