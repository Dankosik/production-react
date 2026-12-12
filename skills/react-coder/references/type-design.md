# What the type actually proves

If you remove a type, what mistake can a specific caller now make? If the only cost is a less polished editor tooltip, start with inference.

## Where inference should stop

- JSX callback parameters, a local `filter` result, and `const canEdit = isOwner && !archived` usually read well without annotations. An extracted handler can lose contextual typing. Use the event type for the actual element or pass the extracted value to the caller.
- In `useState<Selection | null>(null)`, the annotation describes future states. Give a parser or shared hook an explicit return type when callers need a stable public shape or the implementation must reject an incompatible result. A narrower type can hide extra fields from the caller while the object still carries them. If fields must stay private at runtime, return only the allowed fields.
- `satisfies` checks a literal against a type and supplies context for inference. It works well for a complete label map over a closed set. In `{ open: false } satisfies { open: boolean }`, the field may retain the type `false`. Annotate a mutable field with the range of values it must accept. `as const` preserves literal types. `readonly` restricts writes through that type without freezing the runtime object.

## Leaving a title alone or clearing it

A form where an empty string always means no title may need only `string | null`. A partial update lets the user keep, clear, or replace a title. Using `raw.title ?? null` would collapse the first two intentions. This decoder handles one field of already parsed JSON. Its contract trims strings, rejects blank titles, and treats explicit null as a request to clear the title. Other decoders own the remaining fields.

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

All invalid inputs here call for one response, rejection. If the UI needs to distinguish a corrupt record from a correctable field error, return a result that carries the reason. Skip a second decoder when the same owner has already checked an internal object. `Object.hasOwn` requires a compatible ES2022 runtime. The `in` check lets TypeScript narrow the object to one with the field. Reuse an existing project decoder when it covers the contract.

**Check the outgoing request.** For `{}` the body omits the key. For `{title: null}` the key is present with null. For `{title: " A "}` it contains the normalized value. An array, `{title: 7}`, and an empty title must never reach the write. Use independent literal expectations.

## Where trust ends

Treat JSON, navigation history, persisted snapshots, and window messages as untrusted where they enter the application. Distinguish malformed text from an invalid value when it changes recovery or diagnostics. An annotation, assertion, or `satisfies` applied to `any` does not validate input. A hand-written `is` predicate can also be wrong. Check message origin, the expected source window where relevant, and authorization separately from shape. Enforce agreed limits on large inputs before expensive parsing where possible.

Use the decoder's output when it normalizes, strips, or supplies fields. [Bluesky's reader](https://github.com/bluesky-social/social-app/blob/3677c9887360bb06f4d5652a7b654c3ef498231f/src/state/persisted/schema.ts#L193-L219) checks the shape and returns the original object. That works only when the caller can use the input unchanged. Decide what a failed check discards — a field, a record, or an entire snapshot.

Adding a variant to a closed internal union should force a review of the relevant branches. Handle unfamiliar external values before converting to the internal type. Never infer success from an unknown value.

[TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Assertions and inference](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) · [Contextual typing with satisfies](https://github.com/microsoft/TypeScript/issues/55189#issuecomment-1656305849) · [Verifying a message sender](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage#security_concerns)
