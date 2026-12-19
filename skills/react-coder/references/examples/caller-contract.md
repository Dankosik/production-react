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

Both omit the button without a handler; Enter on Retry invokes `retry()` without submitting an enclosing form. The arrow keeps `MouseEvent` from replacing a command's default argument. Keep actions outside `role="alert"` text; use ordinary text or `role="status"` for non-urgent feedback.

Use `LoadFailure` for a shared label, placement, and button type (a visible disabled retry is a separate fact). Use `Frame` when one screen needs a help link. For a shared policy allowing retry, help, or neither, use `recovery?: Recovery`:

```ts
export type Recovery =
  | { readonly kind: "retry"; readonly run: () => void; readonly href?: never }
  | { readonly kind: "help"; readonly href: string; readonly run?: never };
```

[Decision guide](../caller-contract.md)
