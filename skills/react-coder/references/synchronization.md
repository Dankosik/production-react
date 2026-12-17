# Render, events & `useEffect` synchronization

Why does this happen now? Derive the view from current inputs during render. Keep writes, subscription setup and ad hoc client requests outside render. Use supported render-time reads such as [async Server Components](https://react.dev/reference/rsc/server-components#async-components-with-server-components) where available.

When the user confirms an action, capture its target and payload in the event handler or form action. When an external system must follow the visible screen even on direct entry or Back, check the router, data library and existing subscriptions before adding a `useEffect`.

If opening the folder must record a view, check existing navigation events and deduplication rules. An effect cannot guarantee exactly-once delivery. Keep reading mail a separate action unless the product links them.

## Stale closures, `StrictMode` cleanup & hydration

A handler captures a render snapshot (watch for **stale closures**). A [single event update](https://react.dev/reference/react/useState#is-using-an-updater-always-preferred) may use it directly; use a **functional state updater** (`setState(prev => ...)`) or reducer to include earlier queued changes. Keep requests out of updaters and leave props, state and cached objects unchanged.

Which change replaces the resource, and which only changes what the next event should do? A new account can replace a [subscription to the same folder](render-effects.md). A notification preference may apply only when the next message arrives. Keep the resource's dependencies visible when separating [event logic (`useEffectEvent`)](https://react.dev/reference/react/useEffectEvent) from an effect.

Release the captured resource on dependency change and unmount. Under **`React.StrictMode` double-invocation** (setup → cleanup → setup), check both the count and identity of live subscriptions or timers—an “already ran” ref flag can leave the second setup empty. Consider `useSyncExternalStore` for custom external stores. A fetch effect needs **`AbortController` or an ignore flag** against stale responses.

Use `useLayoutEffect` for necessary DOM measurements before paint. Prevent **hydration mismatches** by matching server HTML to the initial client render and keeping browser-only reads on the client. Where not already handled by the React Compiler, use `useMemo` and `useCallback` when avoiding measured work or preserving **referential stability** for a consumer such as a subscription or [hook caller](https://react.dev/reference/react/useCallback#optimizing-a-custom-hook). Leave resource lifetime with its owner.

[When effects help](https://react.dev/learn/you-might-not-need-an-effect) · [Cleanup](https://react.dev/reference/react/useEffect) · [External stores](https://react.dev/reference/react/useSyncExternalStore) · [Hydration](https://react.dev/reference/react-dom/client/hydrateRoot) · [Grafana review](https://github.com/grafana/grafana/pull/120467#discussion_r2962317709) and [two reasons to load](https://github.com/grafana/grafana/blob/ec3827db9f5608851a20cb4084513d68b6affea0/public/app/features/datasources/components/SuggestedDashboardsLoader.tsx#L145-L154)
