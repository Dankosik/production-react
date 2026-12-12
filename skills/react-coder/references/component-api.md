# What can the caller choose?

Read a real call beside a misuse the type should reject. Which inputs can coexist? Who accepts a transition?

## Who supplies the retry action?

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

`kind` selects the branch. `?: never` rejects a conflicting field even on assembled props if its type still exposes the field. Narrower aliases can hide it. Try a literal and a spread. Without [exactOptionalPropertyTypes](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html), explicit `undefined` may pass. Allow both actions if they are independent. Check compatibility before replacing a published prop.

## What does the callback promise?

A parent can decline `onOpenChange(next)` by keeping `open` unchanged. `defaultOpen` initializes an uncontrolled dialog. Support both modes only for real callers.

`onSave(draft)` requests a write. `onSaved(result)` reports confirmation. If the caller awaits completion, expose that in the type and handle rejection. A `() => void` callback can silently discard a Promise.

Use `T` to connect `items: readonly T[]` with `onSelect: (item: T) => void`. Constrain only what the operation needs. Verify that `Pick` or `Omit` preserves meaningful union distinctions.

Give content one source. When a slot forces callers to copy private layout and keyboard behavior, offer a complete part. Gutenberg [debated footer duplication](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3207011410), [removed a flag](https://github.com/WordPress/gutenberg/pull/71276) and [exposed the footer](https://github.com/WordPress/gutenberg/blob/e1b2e352994ea47522c0613292db3e92ce7b81b9/packages/dataviews/src/components/dataviews/stories/index.story.tsx#L179-L191). Sentry [separated content from behavior](https://github.com/getsentry/sentry/pull/131075#discussion_r4597057061) and [kept both links](https://github.com/getsentry/sentry/blob/bb9b415a9e2a64306c5e7a7b6f3188d1663d53bc/static/app/components/core/entityHeader/entityHeader.spec.tsx#L551-L577).

[Excess properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks) · [Void callbacks](https://www.typescriptlang.org/docs/handbook/2/functions.html#return-type-void)
