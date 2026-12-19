# View states & TSX branch order

Order branches by access and data availability so failures preserve usable state
when policy allows and revoke protected data immediately when scope changes.

- **Access before data**: verify authorization before rendering protected rows,
  and withdraw unauthorized rows immediately when scope or identity changes.
- **Absent vs empty vs incomplete**: distinguish missing data (`undefined`:
  loading or initial failure) from a confirmed empty list (`[]`). A stalled
  pagination cursor proves neither absence nor a final total — state which pages
  are covered.
- **Initial failure vs background refresh error**: under stale-while-revalidate,
  branch on `rows === undefined` before rendering content so a background refresh
  failure can surface a status message while preserving the last authorized rows
  and keyboard focus; if every failure revokes access, return on error first.
- **Query-bound empty state**: associate displayed rows and "no matches" copy
  with the query that produced them, not the latest unsubmitted input; clear an
  old empty result before the next search settles.
- **Single-segment route IDs**: validate dynamic IDs against path traversal (such
  as a UUID or strict allow-list) — `encodeURIComponent("..")` returns `".."`,
  letting `.` and `..` alter the resolved URL path. Use the router's link builder
  when its encoding rules differ.
- **Subtree & focus preservation**: identical final markup can hide a remounted
  node that dropped focus or a draft. Keep stable record `key`s, stable component
  positions, and split components only for genuinely distinct lifetimes. Keep
  metric zeroes visible while guarding visibility booleans explicitly (`count > 0`).

Worked example (open only if designing initial vs refresh failure branches): [Refresh failure](examples/view-state.md).
