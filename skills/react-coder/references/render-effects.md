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

`watch` returns cleanup for that folder. Switching folders releases the previous subscription. Updating the count never marks mail read. If `watch` changes on every render, inspect its owner. Keep reactive dependencies so a new account can replace the subscription even when the folder ID stays the same. Remove a redundant subscription when a shared source already supplies the data.

[Decision guide](synchronization.md)
