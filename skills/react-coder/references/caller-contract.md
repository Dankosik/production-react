# Component APIs & seams

Show one ordinary call beside one misuse the compiler should reject (and the most
different second caller when available). Preserve existing imports, defaults, DOM
roles, focus, form state, and callback order that consumers rely on.

- **Consumer needs**: design props and hook results around what each consumer
  actually needs. Keep caller-specific capabilities local when exposing them
  to every consumer adds obligations or permits invalid combinations. Preserve
  a cohesive domain object when splitting it would force callers to reconstruct
  its meaning.
- **Event leakage**: invoke zero-arg commands explicitly (`onClick={() =>
  onRetry()}`) rather than passing `onRetry` straight to `onClick`, which
  forwards `MouseEvent` and silently overrides any default parameter.
- **Mutually exclusive props**: model conflicting modes as a discriminated union
  (`kind` tag plus `?: never` on opposing fields) rather than independent
  booleans. Test both a fresh JSX literal and a spread object: narrower aliases
  can hide conflicting fields, and without `exactOptionalPropertyTypes` explicit
  `undefined` still passes. Keep props separate when two actions can coexist.
- **Controlled vs uncontrolled**: in controlled mode, treat `onOpenChange(next)`
  as a **request** the parent may decline by keeping `open` unchanged (add a
  `reason` argument only if it changes that decision); use `defaultOpen` for
  uncontrolled initialization. Support dual mode only for real callers.
- **Request vs confirmation & async callbacks**: name handlers by commitment
  (`onSave` requests; `onSaved` confirms) and check what callers may safely do on
  the next line after `await` (naming a request like confirmation invites
  discarding unsaved drafts). Return `Promise<...>` when callers await completion
  and handle rejection; `() => void` silently accepts and discards Promises.
- **Wrapper + child gesture order**: check the underlying primitive's composition
  contract before relying on `preventDefault()` to cancel its action or before
  counting clicks as accepted transitions; count accepted opens in the state
  owner.
- **Generics & distributive transforms**: connect related props (`items: readonly
  T[]`, `onSelect: (item: T) => void`) with minimal constraints. Watch for
  non-distributive `Pick` or `Omit` collapsing a discriminated union into a wide
  object type.
- **Slots vs compound parts**: give content one owner. Offer a complete compound
  part when a free slot would force callers to copy private layout or keyboard
  behavior; keep a free slot when one caller needs an unrelated control.

Worked example (open only if choosing between callback, slot, or discriminated union): [Retry button or slot](examples/caller-contract.md).
