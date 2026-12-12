# Editing a verified implementation

Work from a fresh context with the verified snapshot, task, original base, and assigned scope. Preserve tests, dependencies, public APIs, and behavior. In read-only mode, provide proposals only. Track a newly discovered regression separately from a readability change.

## What must remain stable

Compare the call site, observable transitions, and example failures. Consider dependencies on node position, focus, selection, drafts, Tab order, accessible names, the moment a control becomes disabled, and request count. Identical final DOM snapshots can hide different interaction paths. Preserve triggers, cleanup, error precedence, history, and retry semantics.

## Edits worth making

1. Remove duplicate storage or forwarding of an already available value when it serves no independent scenario. Preserve the submitted snapshot and unsaved input even when they are temporarily equal.
2. Place a command's condition, label, and action where a reader can predict them together. Keep early returns on the correct side of hooks, access checks, and side effects.
3. Name a genuinely hidden distinction. `onRequestClose` and `onClosed` can describe different events. Swapping one clear synonym for another rarely justifies a diff.
4. After extraction, check the component type in the tree, keys, forwarded refs, and handlers. Preserve the order of state changes and external actions even when a different order looks more symmetrical.
5. If the code already expresses its contract clearly, leave it alone.

Check the diff scope and test inventory against the initial snapshot. After authorized edits, rerun the established checks. Explain which burden disappeared for the reader, what you deliberately preserved, and which suspected issues need separate verification. The workflow owner retains decisions about acceptance and publication.
