# Watching a folder and marking mail read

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

`watch` returns cleanup for that folder; switching folders releases the previous subscription, and updating `unread` never marks mail read. Keep `watch` reactive so an account change replaces the subscription even when `folderId` stays identical; if `watch` changes every render, inspect its owner. Remove a local subscription when a shared source already supplies the data.

[Decision guide](../synchronization.md)
