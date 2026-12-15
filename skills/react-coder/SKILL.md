---
name: react-coder
description: >-
  Design, implement, refactor, and review React applications in TypeScript.
  Use for TSX, component APIs, hooks, forms, URL state, server data, async actions,
  and interaction tests. Outside JSX, use for types, transformations, and contracts
  that determine how a React interface behaves.
---

# React with TypeScript

Write for the next maintainer. From the call site they should see what the user can do. From the component they should see who owns each value, what changes after an action and how the user can continue after failure.

Start with a real caller and the project's instructions. Respect installed versions, the design system, application boundaries and permissions. Preserve the caller's contract unless the task changes it.

## Which decision are you making?

Open the relevant guide. Read a worked example only when its specific case affects your choice.

| Decision | Guide | Worked example |
| --- | --- | --- |
| Inference, validation, omission and null | [Types at the boundary](references/input-types.md) | [Keep, clear, replace](references/type-design.md) |
| Props, callbacks, generics and slots | [Component APIs](references/caller-contract.md) | [Retry button or slot](references/component-api.md) |
| Shared rule, inline code, function, hook or component | [Responsibility](references/responsibility.md) | [Pause button and phone priority](references/component-boundaries.md) |
| Loading, failure, empty results and refresh | [Reading TSX](references/view-state.md) | [Refresh failure](references/tsx.md) |
| Drafts, URL, snapshots and resets | [State ownership](references/drafts.md) | [Live filter or draft](references/state-ownership.md) |
| Calculation, command or synchronization | [Render and effects](references/synchronization.md) | [Folder subscription](references/render-effects.md) |
| Late results, cancellation and retries | [Async actions](references/completion.md) | [Rename and reopen](references/async-actions.md) |
| Correcting input and restoring keyboard control | [Recovery and focus](references/recovery.md) | [Field associations](references/recovery-focus.md) |
| Proving the next user action | [Interaction tests](references/verification.md) | [Two invalid fields](references/interaction-tests.md) |

## What should the code reveal?

Name actions by their effect. Group values that change together. Derive the view during render. Keep a separate draft when it can legitimately differ from the applied value.

Follow a command past completion. A confirmed save can still update the original record after the right to close the current dialog has expired.

Compare working designs by the next plausible change. Which caller would have to remember a hidden rule twice? Keep the simpler form when it protects the same behavior. Implement only the requested change. Leave sound code alone.

Run required checks. Choose evidence that would fail for the specific mistake. Report what changed, what you observed and what remains unverified.

## Phase briefs

The coordinator owns the [workflow](references/pipeline.md). Use only your assigned brief. Routine edits require no extra roles. Stay within the task's limits on edits, delegation and publication.

[API design](references/api-architect.md) · [API critique](references/api-critic.md) · [Implementation review](references/mech-critic.md) · [Independent tests](references/whitebox-test-author.md) · [Selection](references/design-synthesizer.md) · [Mutation triage](references/mutation-triage.md) · [Self-review](references/post-green-audit.md) · [Revision](references/revision-pass.md)
