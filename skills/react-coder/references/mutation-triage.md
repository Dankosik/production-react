# Mutation triage — what did the tests miss?

Start from a passing snapshot. In read-only mode, describe the hypothesis. Otherwise change one behavior at a time in an authorized isolated copy, inspect the diff and restore the snapshot after each run. Keep the user's checkout and existing assertions intact.

Illustrative React mutations to try when the matching feature is in scope:

| Deliberate defect | Distinguishing observation |
| --- | --- |
| Check only the entity ID | Reopen the same entity. Check the dialog, draft, pending state and messages before and after the old result. |
| Show every error | A late failure stays hidden while an active one appears. |
| Require an open form for cache updates | The original authorized entry becomes stale. An unrelated one stays untouched. |
| Clear all field errors | The neighboring field retains its error state and description. |
| Always focus Add | Failed deletion returns focus to the surviving row's action. |

Count only the intended failure or compiler diagnostic. Keep timeouts, broken builds and environment errors separate. For surviving changes, distinguish missing coverage, unreachable branches and equivalent behavior. Add a focused regression for a real gap. Handle an underlying product defect separately. Rerun affected checks and report unresolved cases.
