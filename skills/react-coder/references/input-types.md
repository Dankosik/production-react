# Types at the trust boundary — parse, don't validate

Decide what the type actually guarantees at runtime versus compile time.

- **Decode `unknown` at entry**: parse untrusted JSON, persisted storage,
  navigation params, and `postMessage` payloads through a decoder or schema at
  the boundary. Use the decoder's transformed output (keep the raw input only
  when validated unchanged), guard own keys with `Object.hasOwn` against
  prototype properties, and apply agreed size limits before expensive parsing.
  Check origin, expected sender, and authorization separately from shape.
- **Fail closed**: require explicit allow-listed values for success or
  permission; map unknown external values explicitly before narrowing to a closed
  union, and decide whether an invalid value rejects a field, record, or
  snapshot. Keep `as`, `!`, and `satisfies` on `any` out of untrusted input
  validation, and audit custom type predicates closely.
- **Structural typing leaks**: narrower return types hide extra properties from
  TypeScript without stripping them at runtime (excess-property checks apply
  only to fresh object literals). Construct an explicit output object whenever
  private fields must not leak.
- **`satisfies` contextual narrowing**: use `satisfies` to validate complete
  literal maps while retaining specific keys. Annotate mutable fields explicitly:
  in `{ open: false } satisfies { open: boolean }`, `open` can stay narrowed to
  `false`.
- **Tri-state PATCH**: distinguish omitted, `null` (clear), and supplied
  replacement values with a discriminated union, and verify the serialized wire
  payload (`{}` vs `{ title: null }` vs `{ title: "A" }`).
- **Selective exhaustiveness**: make a branch exhaustive (`satisfies Record<Stage,
  string>` or `never` check) when each new variant requires a new decision; keep
  predicates (`stage === "loading"`) non-exhaustive when all other variants share
  one specified answer.

Worked example (open only if modeling tri-state PATCH decoding): [Keep, clear or replace](examples/input-types.md).
