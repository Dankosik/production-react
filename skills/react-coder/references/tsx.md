# Which branch wins?

Check access before showing protected data. Keep label choices near the control. `canSubmit` can name a domain rule. `showContent` can obscure a simple `items.length > 0`.

## Should a refresh error replace the list?

`ByError` and `ByData` produce the same initial DOM. Here `undefined` means no response and `[]` means confirmed empty. The caller supplies authorized rows, safe error text, meaningful link names and stable IDs unique among siblings.

Validate each ID as a single route segment, such as a UUID. Encoding still lets [`.` and `..` change the path](https://url.spec.whatwg.org/#double-dot-path-segment). Use the router's link builder when its rules differ.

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

Suppose a failed refresh must leave the last result usable. `ByError` needs a narrower early return. `ByData` already separates the case without data. Only its content branch changes in `Refreshable`. If every failure blocks access, `ByError` is simpler. Withdraw unauthorized rows immediately when scope changes.

A replacement link can look identical after losing focus. Focus a link, fail the refresh and check the message, focus and next action. Reorder rows while editing one. Keep keys attached to records, shared fields and subscriptions in stable positions, and ordinary hooks above early returns. Split components for distinct lifetimes.

## What does an empty result prove?

- `count && …` can render zero. Use `count > 0` to control visibility. Preserve zero as a metric.
- A stalled cursor proves neither absence nor a final total. Say which pages the result covers.
- Associate rows with the query that produced them. Keep useful controls available during refresh where appropriate.

Clear a search with no matches before the next request starts. The old empty result says nothing about the whole collection. A Mattermost reviewer [suggested returning the fetched term](https://github.com/mattermost/mattermost/pull/39500#discussion_r4475115434). The [merged hook](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/use_global_attributes_listing.ts#L113-L119) omits it and the [table still uses current input](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/global_attributes_table.tsx#L614-L640) for its empty message.

[State preservation](https://react.dev/learn/preserving-and-resetting-state) · [Conditional JSX](https://react.dev/learn/conditional-rendering) · [List keys](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
