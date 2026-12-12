# A component API you can read at the call site

Put the type, an ordinary call, and a mistake the contract should prevent side by side. Imagine the implementation is unavailable. Who supplies the value? What does the callback receive? Who decides whether a transition happened? Which choices can coexist?

## One failure, two useful APIs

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

Consider each call independently. With no retry handler, both omit the button. Pressing Enter on the button invokes retry without submitting the enclosing form. The arrow calls the command with no arguments. Passing the command directly to `onClick` would give it the [click event](https://react.dev/learn/responding-to-events#stopping-propagation), which could replace a default argument.

Here the failure needs immediate attention. Keep the action outside the [alert text](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role). For less urgent feedback, choose ordinary text or a status.

Prefer `LoadFailure` when screens share a retry policy. The caller decides whether retry is available. The component owns the label, button type, and placement. An extra `canRetry` would duplicate the presence of the handler. A visible but temporarily disabled retry is a separate fact.

**New requirement.** Some screens offer a help link instead of retry. With `Frame` only the call site changes. This works well for products with different actions. When the application permits one of the two actions or neither, use `recovery?: Recovery` and let one component choose the link or button.

```ts
export type Recovery =
  | { readonly kind: "retry"; readonly run: () => void; readonly href?: never }
  | { readonly kind: "help"; readonly href: string; readonly run?: never };
```

Use `kind` for branching. Add `?: never` when the opposite field must be rejected even on an assembled object. It only catches fields visible in the caller's type. A narrower alias can hide a runtime field. Try a literal and a spread. Without [`exactOptionalPropertyTypes`](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html) an explicit `undefined` may still pass. If both actions are useful together, let the caller supply both. Check existing callers and compatibility before replacing a published prop.

## What belongs in the interface

- In a controlled dialog, `onOpenChange(next)` requests a change. `open` supplies the authoritative value. `defaultOpen` supplies an initial value in an uncontrolled dialog. Support both modes only when real callers need them. Identify who can decline a close request.
- `onSave(draft)` expresses intent. `onSaved(result)` denotes a confirmed outcome. If callers wait for completion or show failures, reflect that in the return type and rejection handling. A `() => void` callback can accept an async function whose result nobody awaits.
- `T` earns its place when it connects `items: readonly T[]` to `onSelect: (item: T) => void`. Constrain only the properties the operation needs. When wrapping a union, check real calls to see whether `Pick` or `Omit` preserved the distinctions you rely on.
- Give content one source. A slot helps when the structure varies. If ordinary callers must copy private classes, navigation, and keyboard behavior, offer a complete composable part.

Gutenberg [debated copying private footer markup](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3207011410). The [follow-up removed the hiding flag](https://github.com/WordPress/gutenberg/pull/71276) and [made the footer a composable part](https://github.com/WordPress/gutenberg/blob/e1b2e352994ea47522c0613292db3e92ce7b81b9/packages/dataviews/src/components/dataviews/stories/index.story.tsx#L179-L191). Sentry [separated rendered content from link behavior](https://github.com/getsentry/sentry/pull/131075#discussion_r4597057061) while [keeping two independent links](https://github.com/getsentry/sentry/blob/bb9b415a9e2a64306c5e7a7b6f3188d1663d53bc/static/app/components/core/entityHeader/entityHeader.spec.tsx#L551-L577).

[Excess property checks](https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks) · [What a void callback can return](https://www.typescriptlang.org/docs/handbook/2/functions.html#return-type-void)
