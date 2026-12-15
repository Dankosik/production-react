# Who supplies the retry action?

```tsx
import type { ReactNode } from "react";

type FrameProps = { readonly text: string; readonly action?: ReactNode };
export function Frame({ text, action }: FrameProps) {
  return (
    <div>
      <div role="alert">{text}</div>
      {action}
    </div>
  );
}

type FailureProps = { readonly text: string; readonly onRetry?: (() => void) | undefined };
export function LoadFailure({ text, onRetry }: FailureProps) {
  return (
    <div>
      <div role="alert">{text}</div>
      {onRetry && <button type="button" onClick={() => onRetry()}>Retry</button>}
    </div>
  );
}

export function withSlot(retry?: () => void) {
  return (
    <Frame
      text="Load failed"
      action={retry && <button type="button" onClick={() => retry()}>Retry</button>}
    />
  );
}

export function withCallback(retry?: () => void) {
  return <LoadFailure text="Load failed" onRetry={retry} />;
}
```

Both omit the button without a handler. Enter on the focused Retry button invokes retry without submitting the form. The arrow keeps the [click event](https://react.dev/learn/responding-to-events#stopping-propagation) from replacing a command's default argument. Keep actions outside the urgent [alert text](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role). Ordinary text or a status suits less urgent feedback.

Use `LoadFailure` for a shared label, placement and button type. The handler already says whether retry exists. A visible but disabled retry is a separate fact.

If one screen needs a help link, `Frame` lets that caller change alone. For a common policy allowing retry, help or neither, use `recovery?: Recovery`.

```ts
export type Recovery =
  | { readonly kind: "retry"; readonly run: () => void; readonly href?: never }
  | { readonly kind: "help"; readonly href: string; readonly run?: never };
```

[Decision guide](caller-contract.md)
