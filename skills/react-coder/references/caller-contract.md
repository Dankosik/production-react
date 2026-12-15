# What can the caller choose?

Read a real call beside a misuse the type should reject. Which inputs can coexist? Who accepts a transition?

Keep events out of command arguments. Model mutually exclusive props as a discriminated union and check callers that spread values.

A `kind` tag selects the branch. `?: never` rejects a conflicting field even on assembled props if its type still exposes the field. Narrower aliases can hide it. Try a literal and a spread. Without [exactOptionalPropertyTypes](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html), explicit `undefined` may pass. Allow both actions if they are independent. Check compatibility before replacing a published prop.

## What does the callback promise?

A parent can decline `onOpenChange(next)` by keeping `open` unchanged. `defaultOpen` initializes an uncontrolled dialog. Support both modes only for real callers.

When a child and a wrapper handle the same gesture, check their call order. Which action can the child veto? Which callbacks still run? A click can count as an attempt even when the dialog stays closed. Check the primitive's contract before relying on `preventDefault()` to cancel its action.

`onSave(draft)` requests a write. `onSaved(result)` reports confirmation. If the caller awaits completion, expose that in the type and handle rejection. A `() => void` callback can silently discard a Promise.

Use `T` to connect `items: readonly T[]` with `onSelect: (item: T) => void`. Constrain only what the operation needs. Verify that `Pick` or `Omit` preserves meaningful union distinctions.

Give content one source. When a slot forces callers to copy private layout and keyboard behavior, offer a complete part. Gutenberg [debated footer duplication](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3207011410), [removed a flag](https://github.com/WordPress/gutenberg/pull/71276) and [exposed the footer](https://github.com/WordPress/gutenberg/blob/e1b2e352994ea47522c0613292db3e92ce7b81b9/packages/dataviews/src/components/dataviews/stories/index.story.tsx#L179-L191). Sentry [separated content from behavior](https://github.com/getsentry/sentry/pull/131075#discussion_r4597057061) and [kept both links](https://github.com/getsentry/sentry/blob/bb9b415a9e2a64306c5e7a7b6f3188d1663d53bc/static/app/components/core/entityHeader/entityHeader.spec.tsx#L551-L577).

[Excess properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks) · [Void callbacks](https://www.typescriptlang.org/docs/handbook/2/functions.html#return-type-void)
