# Why does this happen now?

Derive the view from current inputs during render. Keep writes, subscription setup and ad hoc client requests outside it. Use supported render-time reads such as [async Server Components](https://react.dev/reference/rsc/server-components#async-components-with-server-components) where available.

When the user confirms an action, capture its target and payload in the handler or form action. When an external system must follow the visible screen even on direct entry or Back, check the router, data library and existing subscriptions before adding an effect.

## Watching a folder and marking mail read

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

`watch` returns cleanup for that folder. Switching folders releases the previous subscription. Updating the count never marks mail read. If `watch` changes on every render, inspect its owner. Keep reactive dependencies so a new account can replace the subscription even when the folder ID stays the same. Remove a redundant subscription when a shared source already supplies the data.

If opening the folder must record a view, check existing navigation events and deduplication rules. An effect cannot guarantee exactly-once delivery. Keep reading mail a separate action unless the product links them.

## Which value and resource survive?

A handler sees a render snapshot. A [single event update](https://react.dev/reference/react/useState#is-using-an-updater-always-preferred) may use it directly. Use an updater or reducer to include earlier queued changes. Keep requests out of updaters and leave props, state and cached objects unchanged.

Release the captured resource on dependency change and unmount. Count live subscriptions or timers after setup → cleanup → setup. An “already ran” flag can leave the second setup empty. Consider `useSyncExternalStore` for custom stores. A fetch effect needs cancellation and stale-response rules.

Use `useLayoutEffect` for necessary DOM work before paint. Match server HTML to the initial client render. Keep browser-only work on the client. Use `useMemo` and `useCallback` when avoiding work or preserving identity helps a consumer such as a subscription or [hook caller](https://react.dev/reference/react/useCallback#optimizing-a-custom-hook). Leave resource lifetime with its owner.

[When effects help](https://react.dev/learn/you-might-not-need-an-effect) · [Cleanup](https://react.dev/reference/react/useEffect) · [External stores](https://react.dev/reference/react/useSyncExternalStore) · [Hydration](https://react.dev/reference/react-dom/client/hydrateRoot) · [Grafana review](https://github.com/grafana/grafana/pull/120467#discussion_r2962317709) and [two reasons to load](https://github.com/grafana/grafana/blob/ec3827db9f5608851a20cb4084513d68b6affea0/public/app/features/datasources/components/SuggestedDashboardsLoader.tsx#L145-L154)
