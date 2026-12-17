---
name: react-coder
description: >-
  Design, implement, refactor, and review React applications in TypeScript.
  Use for TSX, component APIs, hooks, useEffect, forms, URL state, server data,
  async race conditions, discriminated unions, accessibility/focus, and interaction tests.
  Outside JSX, use for types, transformations, and contracts that determine how a React interface behaves.
license: MIT OR Apache-2.0
---

# React with TypeScript

Write for the next maintainer. From the call site they should see what the user can do. From the component they should see who owns each value, what changes after an action and how the user can continue after failure.

Start with a real caller and the project's instructions. Respect installed versions, the design system, application boundaries and permissions. Preserve the caller's contract unless the task changes it.

## Which decision are you making?

Open the relevant guide. Each guide links its own tested TS/TSX worked example—open the example only when that specific case affects your choice.

| Decision | Guide |
| --- | --- |
| `unknown` boundary parsing, `satisfies`, discriminated unions, tri-state PATCH, exhaustiveness | [Types at the boundary](references/input-types.md) |
| Controlled vs uncontrolled props, callbacks, event leakage, slots, generics | [Component APIs](references/caller-contract.md) |
| Colocation, Deletion Test, inline vs pure function vs hook vs component | [Component boundaries & responsibility](references/responsibility.md) |
| Loading, background refresh errors, empty states, Rules of Hooks, stable keys | [View states & TSX](references/view-state.md) |
| Derived state, local drafts, URLSearchParams, `key`-based resets | [State ownership & drafts](references/drafts.md) |
| Derived render values, `useEffect` cleanup, `StrictMode`, `useEffectEvent`, hydration | [Render, events & effects](references/synchronization.md) |
| Out-of-order responses, race conditions, cache invalidation, retries, optimistic updates | [Async actions & completion](references/completion.md) |
| React 19 form actions, validation recovery, ARIA, focus trap & focus restoration | [Recovery, accessibility & focus](references/recovery.md) |
| Mutation Mental Test, Testing Library accessible queries, async settle order | [Interaction tests & verification](references/verification.md) |

## What should the code reveal?

Name actions by their effect. Group values that change together. Derive the view during render. Keep a separate draft when it can legitimately differ from the applied value.

Follow a command past completion. A confirmed save can still update the original record after the right to close the current dialog has expired.

Compare working designs by the next plausible change. Which caller would have to remember a hidden rule twice? Keep the simpler form when it protects the same behavior. Implement only the requested change. Leave sound code alone.

Run required checks. Choose evidence that would fail for the specific mistake. Report what changed, what you observed and what remains unverified.

## Review and workflow

Routine edits need no extra roles. Open only the brief that matches your role:

- **Reviewing an existing implementation or PR:** open [Implementation review](references/mech-critic.md) (and [API critique](references/api-critic.md) when reviewing component or hook contracts).
- **Self-checking a non-trivial change before finishing:** open [Self-review](references/post-green-audit.md).
- **Coordinating API-first design, independent tests, or comparing candidates:** open [Coordinating the work](references/pipeline.md). Stay within the task's limits on edits, delegation and publication.
