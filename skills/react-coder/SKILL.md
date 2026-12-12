---
name: react-coder
description: >-
  Design, implement, refactor, and review React applications in TypeScript.
  Use for TSX, component APIs, hooks, forms, URL state, server data, async actions,
  and interaction tests. Outside JSX, use for types, transformations, and contracts
  that determine how a React interface behaves.
---

# React with TypeScript

Write for the engineer who will add the next use case six months from now. The call site should show what the user can do. The component should reveal where each value comes from, who changes it, and what stays on screen after an action. Give that engineer one obvious place to change each rule.

## Choose a reference

Open the material that addresses the decision in front of you. Sometimes a call site and a nearby test are enough. Check the project's own instructions for ownership, required checks, and boundaries.

| Decision | Reference |
|---|---|
| When to infer a type, check an unknown value, or distinguish omission from clearing | [Types and data boundaries](references/type-design.md) |
| Which props belong together, what a callback promises, when to use generics or composition | [Component APIs and call sites](references/component-api.md) |
| When to keep code together, extract a component, function, or hook, or lift state | [Component boundaries](references/component-boundaries.md) |
| Which takes precedence among loading, failure, empty results, content, and background refresh | [Reading TSX](references/tsx.md) |
| What should survive editing, navigation, a data refresh, or reopening | [State ownership and identity](references/state-ownership.md) |
| Whether to derive a value, handle an event, or synchronize with an external system | [Rendering, events, and effects](references/render-effects.md) |
| Who can apply a late response, clear a pending state, or retry a write | [Async actions](references/async-actions.md) |
| How to preserve input, explain failure, and restore keyboard control | [Recovery and focus](references/recovery-focus.md) |
| How to test the user's next step and distinguish a regression from a weak assertion | [Interaction tests](references/interaction-tests.md) |

## Choose between working implementations

Start with a real caller, a related use case, and an observable outcome. Check the installed versions, application boundaries, design system, tests, and permissions. If these disagree, distinguish intended behavior from incidental behavior. Preserve compatibility unless the task changes the caller's contract.

- **Make the choice visible at the call site.** Name an action for its effect. Group data that appears and disappears together. Keep independent facts independent.
- **Give each mutable value an owner.** Derive the view during render. A separate copy needs its own update and reset rules. A typed string, an applied filter, and the response often have different rules.
- **Follow the action to the user's next step.** For a late result, decide separately what happens to the operation, the data, and the current screen. Check what the user can still do after failure.
- **Consider the cost of the next change.** Try a plausible extension. Where would someone have to understand the same rule twice? If you removed a layer, what delicate sequencing would callers have to remember? Prefer the direct version when removing the layer costs nothing material. Use the hypothetical change for comparison. Implement only the requested behavior.

For material changes, use the smallest check that would fail for a specific mistake. Keep the project's required checks. Distinguish what changed, what you observed, and what remains unverified. Leave sound code alone.

## Specialized assignments

Open these references only for the assigned work. A routine edit does not trigger extra roles. Respect the task's limits on edits, delegation, and publication.

- Coordinating multiple phases or independent candidates — [Workflow](references/pipeline.md).
- Designing a shared contract — [API architect](references/api-architect.md). Checking it as a caller — [API critic](references/api-critic.md).
- Reviewing existing code — [Implementation critic](references/mech-critic.md). Writing independent regression tests — [Test author](references/whitebox-test-author.md).
- Comparing candidates — [Design selection](references/design-synthesizer.md). Investigating missed defects — [Mutation triage](references/mutation-triage.md).
- Checking your own work after the first passing tests — [Post-green audit](references/post-green-audit.md). A separate behavior-preserving edit — [Revision pass](references/revision-pass.md).
