---
name: react-coder
description: >-
  React + TypeScript engineering invariants for implementation, refactoring, and
  interaction tests: boundary parsing, component seams, TSX view states, drafts/URL
  state, effect lifecycles, async races, form/focus recovery, and pure-TS UI contracts.
license: MIT OR Apache-2.0
---

# React with TypeScript

Design **deep** React components and hooks with clear **seams**: from a call site,
a maintainer should see what the user can do; from the implementation, who owns
each value, what an async completion may still change, and how the user recovers
after failure.

## Engineering judgment

- Start with a real caller's ordinary action and recovery path. Choose the
  simplest representation that makes both clear.
- Keep behavior with the data whose meaning it defines. Give each invariant
  one owner. Share implementation when the same contract requires the paths
  to change together.
- Judge an interface by what its callers must know. Keep eligibility, ordering,
  and recovery decisions with the owner of the operation.
- Judge a simplification by what becomes easier to verify. Prefer the design
  that gives callers the required capability with fewer obligations and keeps
  the next plausible change local.
- Leave sound code alone when the remaining difference is stylistic.

## Environment and alignment

- Read the repo's `package.json`, `tsconfig.json`, router/query setup, and any
  project glossary or ADRs before choosing patterns (React 18 vs 19, React
  Compiler, `exactOptionalPropertyTypes`, existing caches and primitives).
- Inspect at least one real caller before changing a shared component or hook.
  Preserve the caller's contract unless the task explicitly changes it.
- Before adding a mechanism, check the existing owner, design system, platform
  primitives, and installed dependencies. Reuse an operation that already
  provides the required behavior, including failure and recovery.
- Resolve technical facts from the repo; ask the user only when a **product
  choice** changes user-visible recovery, authority, or data retention (such as
  stale-while-revalidate vs hard error, Escape during a pending save, or draft
  retention across account switches).

## Vocabulary

- **Seam**: the public interface (props, return shape, DOM roles, events) callers
  and tests cross. Prefer deepening a module behind a small seam over thin
  wrappers.
- **Completion authority**: three separate owners on async settlement: server
  write outcome, authorized cache reconciliation, and current UI right to close
  or show errors (guarded by an **attempt token**, not just entity ID).
- **Request vs confirmation**: `onSave` / `onOpenChange` request an action the
  parent may decline; `onSaved` / `onClosed` report confirmed settlement.
- **Deletion Test**: mentally inline the abstraction into a real caller.
  What decision, invariant, ordering constraint, or knowledge of the
  representation would the caller have to reconstruct? Even one caller can
  justify an abstraction that owns a meaningful responsibility. Remove layers
  that merely forward decisions made elsewhere.
- **Mutation Mental Test**: invert or remove a guard and name the exact assertion
  that must turn **red**.

## Decision guides

Open **every** guide whose branch the change enters before editing. Open a
guide's worked example only when that specific case affects your choice.

| When the change touches… | Guide |
| --- | --- |
| `unknown` boundary parsing, `satisfies`, discriminated unions, tri-state PATCH | [Types at the trust boundary](references/input-types.md) |
| Controlled/uncontrolled props, callbacks, event leakage, slots, generic components | [Component APIs & seams](references/caller-contract.md) |
| Colocation, Deletion Test, inline vs pure function vs hook vs component | [Responsibility & depth](references/responsibility.md) |
| Loading vs refresh error, empty states, stale scope withdrawal, route IDs | [View states & TSX](references/view-state.md) |
| Derived state, local drafts, `URLSearchParams`, `key`-based resets, history | [State ownership & drafts](references/drafts.md) |
| Render derivation, `useEffect` cleanup, `StrictMode`, `useEffectEvent` | [Render, events & effects](references/synchronization.md) |
| Out-of-order races, retries, double-submit, cache invalidation, optimistic rollback | [Async completion authority](references/completion.md) |
| React 19 Form Actions, validation recovery, ARIA associations, modal/delete focus | [Recovery & focus](references/recovery.md) |
| Accessible queries, deferred-promise settle order, Mutation Mental Test | [Interaction tests](references/verification.md) |

Comparing radically different component or hook seams before committing to one:
open [Design It Twice](references/design-it-twice.md).

## Done when

- Every guide matching the change's branches was consulted; sound unrelated code
  stays untouched.
- For bug fixes or race/focus regressions, a **red** test reproduced the exact
  symptom before the fix and passes after it (keep a **tight loop** on the target
  test file + `tsc` during iteration, then run required repo checks after the
  final edit).
- Every modified behavioral invariant passes a **Mutation Mental Test** (you can
  name the guard and the assertion that fails if it breaks), or is explicitly
  reported as **unverified** (such as browser layout, screen reader
  announcements, or server idempotency).
- Report what changed, the exact checks observed, and what remains unverified.
