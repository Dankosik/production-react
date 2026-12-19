# State ownership, drafts & URL state

Derive one value from another during render whenever they always agree. Keep a
local draft only when unsubmitted input can legitimately diverge from the
applied value, and name who mutates and resets each.

- **Distinct owners**: the form owns intermediate input; validated
  `URLSearchParams` own shareable filters restored by direct links and
  Back/Forward; the loader or cache owns server snapshots keyed by resource,
  arguments, and access scope (keep selection by ID and handle disappearance
  explicitly); the **attempt** owns the submitted target, version, and payload so
  later typing leaves the in-flight snapshot intact.
- **Controlled acceptance vs `key`-based reset**: live controlled inputs require
  synchronous acceptance (delayed navigation or normalization drops keystrokes).
  A `key`-based reset remounts the subtree, discarding focus and every sibling
  field; to preserve focus or unrelated fields, keep the `key` stable and update
  only the affected field on acceptance.
- **Navigation vs late acknowledgement**: submitting `"coffee"` and typing
  `" beans"` must survive a late acknowledgement of `"coffee"`. URL query strings
  alone cannot distinguish a late ack from Back/Forward navigation — match the
  submitted snapshot/edit revision or handle navigation events when the owner is
  asynchronous.
- **Render-time reset without remount**: prefer derivation or event handlers;
  when only props signal a reset and the DOM node must survive, React permits a
  conditional render-time update of the component's own state whose guard becomes
  false on the next render (keep commands and parent updates out of it).
- **Session identity, keys & history**: reopening an entity starts a new UI
  session, while retrying one command may keep its idempotency key; reset only
  the subtree that must start over. Key sortable rows by stable record ID (never
  `useId` or unstable fields). Preserve unrelated URL params, use `pushState` for
  steps users should revisit and `replaceState` for normalization, and keep
  sensitive data out of URLs and persistent storage unless explicitly authorized.

Worked example (open only if comparing live filter, draft form, and keyed reset): [When should the field reset?](examples/drafts.md).
