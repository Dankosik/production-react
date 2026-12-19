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

## Environment and alignment

- Read the repo's `package.json`, `tsconfig.json`, router/query setup, and any
  project glossary or ADRs before choosing patterns (React 18 vs 19, React
  Compiler, `exactOptionalPropertyTypes`, existing caches and primitives).
- Inspect at least one real caller before changing a shared component or hook.
  Preserve the caller's contract unless the task explicitly changes it.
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
- **Deletion Test**: imagine deleting the wrapper, hook, or helper; keep it only
  if real invariant or coordination complexity would reappear across callers.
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
