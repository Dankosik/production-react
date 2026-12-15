# Refresh failure

`ByError` and `ByData` initially render the same DOM. Here `undefined` means no response and `[]` means confirmed empty. To keep authorized rows during refresh failure, `ByError` needs a narrower early return. `ByData` already separates the case without data, so only its content branch changes in `Refreshable`.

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

[Decision guide](view-state.md)
