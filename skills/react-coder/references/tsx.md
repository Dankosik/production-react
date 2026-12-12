# What readers see on the first pass through TSX

Start where users can tell outcomes apart. `canSubmit` helps when it names a domain rule. Replacing `items.length > 0` with `showContent` can hide the only condition that matters. Check access before showing protected data. Keep a label choice close to its control.

## Branch order sets priority

Before adding background refresh, both components produce the same DOM. Here `undefined` means no response and `[]` means a confirmed empty result. The error is safe user-facing text. The component receives rows for an authorized context.

Each row has a meaningful link name and a stable ID unique among its siblings. The caller has validated that the ID fits one route segment, for example a UUID. Encoding alone still lets [`.` and `..` change the path](https://url.spec.whatwg.org/#double-dot-path-segment). Use the route's link builder when its rules differ.

```tsx
type Row = { readonly id: string; readonly name: string };
type Rows = readonly Row[];
type Initial =
  | { readonly rows: undefined; readonly error?: string }
  | { readonly rows: Rows; readonly error?: never };

function List({ rows }: { readonly rows: Rows }) {
  if (rows.length === 0) return <p>No records</p>;
  return (
    <ul>
      {rows.map(row => (
        <li key={row.id}>
          <a href={"/records/" + encodeURIComponent(row.id)}>{row.name}</a>
        </li>
      ))}
    </ul>
  );
}

export function ByError({ rows, error }: Initial) {
  if (error !== undefined) return <p role="alert">{error}</p>;
  if (rows === undefined) return <p>Loading…</p>;
  return <List rows={rows} />;
}

export function ByData({ rows, error }: Initial) {
  if (rows === undefined) {
    return error === undefined ? <p>Loading…</p> : <p role="alert">{error}</p>;
  }
  return <List rows={rows} />;
}

type Refresh = { readonly rows: Rows | undefined; readonly error?: string };

export function Refreshable({ rows, error }: Refresh) {
  if (rows === undefined) {
    return error === undefined ? <p>Loading…</p> : <p role="alert">{error}</p>;
  }
  return (
    <>
      {error !== undefined && <p role="status">{error}</p>}
      <List rows={rows} />
    </>
  );
}
```

**New requirement.** A temporary refresh failure must preserve the previous list and focus on a link. In `ByError` the reader has to notice and narrow the early return. In `ByData` the branch without data can stay as it is. Extend the branch with data as in `Refreshable`. When every failure makes it unsafe to show the list, `ByError` is simpler. On organization change or access revocation, stop showing data outside the current scope first.

**A counterexample for review.** Replacing a whole subtree can produce an identical-looking link that has lost focus. Focus a specific link, trigger a refresh failure, and check its availability, the message, and focus. For sortable lists, check that the row being edited survives a reorder. The key must follow the record within its parent.

## When one condition is insufficient

- `count && …` can render the number zero. Use `count > 0` for visibility. Show zero when it is the metric itself.
- “Cannot load more” and “the list is complete” can differ. A stalled cursor cannot prove absence or a final total. Distinguish missing from loaded pages and missing from the entire result.
- During a new search, never present old rows as results for the new query. Track which filter the displayed snapshot answers. Preserve useful actions through background requests where appropriate.
- Keep shared containers, fields, and subscriptions in stable positions when interaction depends on continuity. Keep ordinary hooks above conditional returns. Split components when their lifecycles really differ.

A Mattermost reviewer [proposed returning the fetched term with the rows](https://github.com/mattermost/mattermost/pull/39500#discussion_r4475115434). The [merged hook](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/use_global_attributes_listing.ts#L113-L119) omits it, and the [table still selects its empty message from the current input](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/global_attributes_table.tsx#L614-L640). Try clearing a search with no matches before the next request starts. The old empty result cannot establish that the whole collection is empty.

[React on preserving state](https://react.dev/learn/preserving-and-resetting-state) · [Conditional JSX](https://react.dev/learn/conditional-rendering) · [List keys](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
