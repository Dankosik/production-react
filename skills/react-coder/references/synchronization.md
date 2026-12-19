# Render, events & `useEffect` synchronization

Ask *why* work should run now: derive views during render, execute user-confirmed
actions in event handlers or form actions, and reserve `useEffect` for external
synchronization.

- **Check existing owners before `useEffect`**: use supported render-time reads
  (such as async Server Components) where available, and check the router, data
  library, and existing subscriptions before adding an effect for external state
  that must track the visible screen across direct entry or Back/Forward.
- **No exactly-once effect guarantees**: effects cannot guarantee once-only
  delivery (such as view tracking); use navigation events and deduplication
  rules, and keep distinct user actions separate from passive mount effects.
- **Resource replacement vs event preference (`useEffectEvent`)**: separate
  inputs that must replace an external resource (such as an account change
  replacing a subscription to the same `folderId`) from inputs that only change
  how the next event behaves (such as a notification preference). Keep resource
  dependencies visible and isolate non-reactive callback logic with
  `useEffectEvent`.
- **`StrictMode` cleanup symmetry**: release captured subscriptions, timers, and
  `AbortController`s on dependency change and unmount. Under `React.StrictMode`
  double-invocation (setup → cleanup → setup), verify live resource count and
  identity — an "already ran" ref flag leaves the second setup empty. Guard
  client fetch effects with `AbortController` or an ignore flag against stale
  responses.
- **Immutability, external stores & referential stability**: keep requests out of
  state updaters and treat props, state, and cached objects as immutable. Use
  `useSyncExternalStore` for custom external stores. Where React Compiler is not
  active, add `useMemo`/`useCallback` only for measured work or to preserve
  referential stability required by a subscription or custom-hook caller.

Worked example (open only if separating subscription replacement from event handlers): [Watching a folder and marking mail read](examples/synchronization.md).
