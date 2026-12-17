# Types at the boundary — parse, don't validate

What does the type guarantee? Infer local values and JSX parameters when their context is clear. An extracted handler may need the element's event type. If callers need only the value, pass it directly.

Annotate `useState<Selection | null>(null)` to admit future selections. Specify a return type to keep a public shape stable or reject incompatible results. Because TypeScript uses **structural typing**, a narrower type can hide extra fields while the object still carries them (excess property checks apply only to fresh object literals); to keep fields private at runtime, return only the allowed ones.

`satisfies` checks a literal and supplies context. It suits a complete label map. In `{ open: false } satisfies { open: boolean }` the field can remain `false`. Annotate mutable fields with their intended range. `as const` preserves literal types. `readonly` restricts writes through a type without freezing the object.

In a **tri-state PATCH** (partial update) distinguish omission, `null` and a supplied value with a **discriminated union**, and check the wire result.

## Untrusted input & boundary decoding (`unknown`)

Parse `unknown` JSON, persisted data, navigation and `postMessage` payloads at entry—do not use `as` type assertions, `!` non-null assertions or `satisfies` on `any` to validate untrusted input. A custom type predicate can be wrong. Use `Object.hasOwn` to guard against inherited properties. Check origin, expected sender and authorization separately from shape. Apply agreed limits before expensive parsing where possible.

Use the decoder's output when it transforms data. [Bluesky's reader](https://github.com/bluesky-social/social-app/blob/3677c9887360bb06f4d5652a7b654c3ef498231f/src/state/persisted/schema.ts#L193-L219) returns the original object after checking it, appropriate only when the input can be used unchanged. Decide whether failure invalidates a field, record or snapshot. Handle unknown external values before mapping them to a closed union. Never infer success or permission from an unknown input.

## Exhaustiveness (`never` & `satisfies`)

Make a decision exhaustive when each new variant needs a choice. Adding `"paused"` to `Stage` should force a new label in a map checked with `satisfies Record<Stage, string>` (or an exhaustive `switch` assigning to `never`). A predicate asking only “is this loading?” can stay `stage === "loading"` if every other case has the same specified answer.

Worked example (open only if modeling tri-state PATCH parsing): [Keep, clear or replace](type-design.md).

[Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Assertions and inference](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) · [Contextual typing](https://github.com/microsoft/TypeScript/issues/55189#issuecomment-1656305849) · [Message senders](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage#security_concerns)
