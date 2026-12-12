# How the user continues

Classify a failure by the next action available. Check that the user can continue with a pointer, with the keyboard, and by identifying controls through accessible names. For a form, pay attention to retained values, error placement, and focus after the next step.

| Outcome | Preserve | Next action |
|---|---|---|
| Field error | Typed text, unrelated errors, and the hint | Display the error and associate it with the field. Reveal a collapsed section before moving focus into it. |
| Version conflict | The user's edits and information about what changed | Offer comparison or reload according to product policy. Avoid silently overwriting someone else's version. |
| Unknown write outcome | Enough information for an authorized status check or retry | Explain uncertainty. Distinguish retrying a write from refreshing data. |
| Access revoked or identity changed | Visibility and retention boundaries | Remove inaccessible data. Keep input only where permitted. |
| Dialog trigger removed | A logical place in the workflow | Choose a neighboring row, the list, or an explicit next action. On failure, the original trigger often still exists. |

With a function `action` or `formAction`, a submission can complete without throwing even when validation fails. React then [resets uncontrolled fields to their defaults](https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action). To preserve values the user needs for correction, control those inputs or use the submitted values as their new defaults. Check what remains in the fields after the error appears.

## A field with an independent hint and error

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

With two instances, each field must reference its own elements. The form changes the value and removes only the error that no longer applies. The hint remains part of the description. If validation depends on two fields, reevaluate that relationship. Keep internal diagnostics, raw server errors, and secrets out of the description. For multiple errors, decide the priority and purpose of the summary. Several live regions announcing the same text can cause repeated speech.

## What markup tells you

Choosing a link or a button sets expectations for navigation, Enter, Space, and form submission. Inside a form, give secondary actions `type="button"` if the primitive does not already do so. Handle submission on the form itself. Trace the ref, semantics, accessible name, and handlers through wrappers to the actual element. Give each icon button an accessible name that identifies the action in context. Reuse existing keyboard interaction primitives.

For a [modal dialog](https://www.w3.org/TR/wai-aria-1.2/#aria-modal), verify its accessible name and that users cannot interact with the background. Check the [APG keyboard pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for initial focus, Tab and Shift+Tab containment, Escape, an explicit close control, and focus return. If closing must wait, explain why and keep a [keyboard-accessible way to recover](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) even if the request stalls. A shared focus action in `finally` can conceal different requirements for success and failure.

**Counterexample.** “Focus left Delete” passes if focus falls to the document body. Check the actual target. For a “Go to form” action, try both modes when a plan selector can replace the amount input. Scrolling alone does not move keyboard focus. For dynamic lists, also check the next Tab.

[React useId](https://react.dev/reference/react/useId) · [Gutenberg review of finally](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3861146662) · [The agreed focus targets](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3862605603) · [Why a weak assertion would miss lost focus](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3870044126)
