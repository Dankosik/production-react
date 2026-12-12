# Why does this happen now?

Identify what caused the change. Two different reasons can lead to the same loading function. Each has a natural home.

| Cause | Approach |
|---|---|
| Current inputs already determine what to show | Calculate it during render. Use a pure function for a complex decision and consider a reducer for coupled transitions. Keep writes, subscription setup, and ad hoc client requests out of render. Use supported render-time reads such as [async Server Components](https://react.dev/reference/rsc/server-components#async-components-with-server-components) where available. |
| A user confirmed publication, chose a row, or downloaded a file | Use the handler or the project's form action. Capture the target and payload at that moment. |
| An external object must stay in sync while a particular screen is visible | Use a subscription, router, data library, or an effect with its own cleanup. Direct entry and history restoration should work too. |

## A visible folder and an explicit command

```tsx
import { useEffect } from "react";

type InboxProps = {
  readonly folderId: string;
  readonly unread: number;
  readonly watch: (folderId: string) => () => void;
  readonly onMarkRead: (folderId: string) => void;
};

export function Inbox({ folderId, unread, watch, onMarkRead }: InboxProps) {
  useEffect(() => watch(folderId), [watch, folderId]);

  const hasUnread = unread > 0;
  return (
    <section aria-label="Inbox">
      <p>Unread messages — {unread}</p>
      <button type="button" disabled={!hasUnread} onClick={() => onMarkRead(folderId)}>
        Mark all as read
      </button>
    </section>
  );
}
```

`watch` returns an unsubscribe function for that exact folder. Direct entry starts observation. A folder change releases the previous subscription. A new count does not mark mail as read. If `watch` changes identity on every render, find where the resource is created. Removing a dependency to silence a warning risks stale behavior. If a shared subscription already supplies these data, remove the redundant subscription.

**New requirement.** Opening a folder from any route should record a view. That has a different cause from clicking the command. Check for an existing navigation event and the applicable deduplication rule. An effect cannot guarantee exactly-once delivery. Leave the unread count alone unless the product links the two actions.

## Common simplification mistakes

- A handler sees a render snapshot. Use an updater or reducer when the change must include earlier queued updates. A [single update from the current event's snapshot](https://react.dev/reference/react/useState#is-using-an-updater-always-preferred) can use the value directly. Keep requests out of updater functions. Pure calculations must leave props, state, and cached objects unchanged.
- Prefer the existing integration for an external source that exposes a subscription and snapshot. For a custom external store, consider `useSyncExternalStore`. Look at route loaders and cache keys before adding a fetch effect. A custom effect needs rules for cancellation and stale responses.
- Release the resource captured by each effect on dependency change and unmount. Exercise setup → cleanup → setup. An “already ran” flag can leave the second setup without a resource. For intervals, subscriptions, and DOM objects, check the number of live resources after the transition.
- `useLayoutEffect` can be appropriate for synchronizing with the DOM before paint. For server rendering, keep the initial HTML consistent with the first client render. Put browser-only data and interaction code on the appropriate side of the runtime boundary.
- `useMemo` and `useCallback` are optimizations. Use them where avoiding work or keeping an identity stable helps a consumer, such as a memoized child, a subscription, or a [custom hook caller](https://react.dev/reference/react/useCallback#optimizing-a-custom-hook). Give the actual owner responsibility for resource lifetime.

[React on when effects are useful](https://react.dev/learn/you-might-not-need-an-effect) · [Cleanup and dependencies](https://react.dev/reference/react/useEffect) · [External stores](https://react.dev/reference/react/useSyncExternalStore) · [Hydration](https://react.dev/reference/react-dom/client/hydrateRoot) · [Grafana review](https://github.com/grafana/grafana/pull/120467#discussion_r2962317709) and [two reasons to load](https://github.com/grafana/grafana/blob/ec3827db9f5608851a20cb4084513d68b6affea0/public/app/features/datasources/components/SuggestedDashboardsLoader.tsx#L145-L154)
