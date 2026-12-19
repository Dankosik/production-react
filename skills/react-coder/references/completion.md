# Async completion authority

Start with the repo's existing loader, cache, or form owner, and separate server
outcome, cache reconciliation, and current UI authority on every async finish.

- **Three-way completion authority**: guard local UI completion (closing a
  dialog, showing an error) with an **attempt token** (request + session read
  from the live owner — comparing two captured values cannot prove freshness),
  not only entity ID. Guarding the entire completion by screen identity skips
  required cache invalidation; finishing unconditionally lets an old save close a
  reopened form. Reconcile authorized cache entries under their original scope,
  recheck access after identity changes, clear only that attempt's pending state,
  and preserve newer edits.
- **Out-of-order races (`A₁ → B → A₂`)**: identical text can represent distinct
  requests. Keep stale results, errors, and cleanup out of the active view.
  Propagate `AbortController` cancellation when work should stop unless a shared
  cache still needs the result.
- **Retries, intentional duplicates & autosave**: a lost confirmation leaves a
  write uncertain (stopping the wait cannot undo it; follow the server's
  idempotency/reconciliation contract). Two deliberate "add one more" clicks are
  two commands — preserve user intent. For autosave, ignoring stale responses
  cannot order server writes; check server versions, queueing, and coalescing.
- **Confirmed write vs failed refresh**: a write may already be committed when
  the subsequent refresh rejects. In TanStack Query v5, an unhandled rejection
  escaping an awaited `useMutation` `onSuccess` puts the mutation into `error`
  state even though the write succeeded. Handle refresh failure separately, offer
  reload, and verify retry sends only the read.
- **Unmount survival & observer switching**: place work that must survive unmount
  in an owner that outlives the dialog. In TanStack Query, mutation-level and
  per-call handlers diverge when an observer switches or unmounts; verify
  reopening with and without a new submission. Guard direct cache writes against
  newer versions, and roll back optimistic updates only for the failed change (or
  reconcile with confirmed data).
- **Synchronous reentry double-submit**: a `disabled` button alone cannot block
  synchronous reentry, Enter, or secondary triggers before commit — guard command
  acceptance with an in-flight ref or owner check, and verify both `A₁` before
  and after `A₂` across success and failure.

Worked example (open only if separating cache invalidation from dialog close): [The rename succeeded. Which dialog can close?](examples/completion.md).
