# Keep, clear or replace?

In a partial update, `raw.title ?? null` clears an omitted title. This decoder handles one field of parsed JSON, trimming replacements and rejecting blanks.

```ts
export type TitleChange =
  | { readonly kind: "unchanged" }
  | { readonly kind: "clear" }
  | { readonly kind: "set"; readonly title: string };

export function readTitle(value: unknown): TitleChange | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }
  if (!("title" in value) || !Object.hasOwn(value, "title")) {
    return { kind: "unchanged" };
  }

  const title = value.title;
  if (title === null) return { kind: "clear" };
  if (typeof title !== "string") return undefined;
  const trimmed = title.trim();
  return trimmed ? { kind: "set", title: trimmed } : undefined;
}

export function toPatch(change: TitleChange): { title?: string | null } {
  switch (change.kind) {
    case "unchanged": return {};
    case "clear": return { title: null };
    case "set": return { title: change.title };
  }
}
```

Reuse an existing decoder where available. Check the wire result: `{}` for omission, `{title: null}` for clearing, and `{title: "A"}` for `{title: " A "}`. Reject arrays, numeric titles, and blanks before writing; distinguish invalid syntax, shape, or field errors when recovery or diagnostics differ.

[Decision guide](../input-types.md)
