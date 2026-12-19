# Responsibility, depth & seams

Follow one user action from permission to outcome. Prefer **colocation**
(condition, handler, and JSX together) and **deep** modules (substantial behavior
hidden behind a small **seam**).

- **Deletion Test**: keep a clear local expression inline. Name a pure function
  when its name lets readers apply a rule without reconstructing the steps.
  Extract a component when a section owns confirmation, unavailability reasons,
  or repeated visibility/interaction rules. Extract a custom hook when it owns
  setup, replacement, cleanup, or a fragile sequence of resets and key checks
  shared across callers. Delete thin forwarding wrappers that leave every
  decision in the parent.
- **Parallel rules vs shared abstractions**: share a decision only when every
  case must evolve together; keep parallel expressions visible when a local
  exception should stay obvious rather than risk accidental cross-screen changes.
- **Command & state ownership**: keep command acceptance in the operation owner
  even when multiple controls trigger it. Lift shared selection or attempt state
  to the nearest common owner with the right lifetime; a single handoff rarely
  warrants a new context or store. Remember each custom hook call owns separate
  local state unless it subscribes to context, `useSyncExternalStore`, or a
  shared cache.
- **Component identity & refactor preservation**: define components at module
  scope (defining a component inside a parent creates a new type every render and
  remounts the subtree). After extracting or moving code, verify refs, accessible
  names, handlers, keys, focus, and keyboard behavior still reach the real native
  element, and preserve existing exports and bundle boundaries.

Worked example (open only if deciding between inline control, extracted component, or parallel rules): [Decisions in a job row](examples/responsibility.md).
