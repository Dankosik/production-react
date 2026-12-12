# When an operation outlives the screen

A command has a known target when it starts. By the time it finishes, the screen may show another target, a newer version of the same record, or a fresh session in the same form. Decide separately what happened on the server, what data needs reconciliation, and what the current interface may do.

## First decide what repetition means

| Scenario | User intent | Failure to watch for |
|---|---|---|
| Search with new text | See results for the current query | A stale error or `finally` overwrites the new result. Matching text alone misses A₁ → B → A₂. |
| Retry a write after losing the response | Resolve or complete one attempt | A new request identity might create a second record. The server contract governs retries and reconciliation. |
| Intentionally click “Add one more” twice | Issue two commands | Indiscriminate blocking or deduplication loses intent. |
| Autosave a document | Keep the latest content on the server too | Ignoring an old response cannot control the order of writes on the server. Check versioning, queuing, and whether intermediate snapshots can be coalesced. |

Check the existing loader, cache, or form first. When a read is superseded, prevent its completion from updating the wrong view. Pass the owner's cancellation signal when the operation supports it and the work should stop. A [shared cache may still need the result](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation#default-behavior). Stopping a wait does not prove a write was canceled. When the signed-in user changes, limit both updates to the old cache and access to its contents.

## An old save and a new form

Consider a rename with three possible outcomes. On success, mark the original resource stale while access to its cache is still permitted. A late completion must leave the new dialog open. For an active attempt, clear the local pending state on every outcome.

```ts
type Attempt = {
  readonly recordId: string;
  readonly title: string;
  readonly session: string;
  readonly request: string;
};

type Outcome = "saved" | "conflict" | "unconfirmed";

type Owner = {
  readonly save: (attempt: Attempt) => Promise<Outcome>;
  readonly canRefresh: (attempt: Attempt) => boolean;
  readonly markStale: (recordId: string) => void;
  readonly isActive: (attempt: Attempt) => boolean;
  readonly finish: (outcome: Outcome) => void;
};

export async function rename(attempt: Attempt, owner: Owner) {
  let result: Outcome;
  try {
    result = await owner.save(attempt);
  } catch {
    result = "unconfirmed";
  }

  if (result === "saved" && owner.canRefresh(attempt)) {
    owner.markStale(attempt.recordId);
  }
  if (owner.isActive(attempt)) owner.finish(result);
}
```

The simplified `save` adapter recognizes business failures and records diagnostics safely. By contract a rejection means the outcome is unconfirmed. Here `markStale` is synchronous, cannot throw, and already targets the authorized cache for this attempt. If IDs repeat across stores in a shared cache, include the original store in the [cache key](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys).

`isActive` reads the owner's current state, including whether the dialog is open, its session, and the attempt. `finish` clears the pending state and decides whether to close or display a problem in one transition. Use existing library and form handlers directly when they already cover these responsibilities.

**Why order matters.** A blanket `if (!isActive) return` at the start of completion can leave successfully changed data marked fresh. Removing the check before `finish` lets the old dialog change the new one. When refreshing data takes time, handle refresh failure separately from the write outcome. Recheck permission for local actions after awaiting the refresh. A read failure alone is no reason to repeat a write. Writing a result directly to the cache also requires protection against overwriting a newer version.

## A successful write followed by a failed refresh

Suppose an operation issues a receipt and then refreshes the order. Catching both failures in the same branch can show “Receipt not issued” after confirmed issuance. The user might repeat an already completed command.

Identify the confirmation point. In [TanStack Query v5](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation), if the `onSuccess` handler defined on `useMutation` awaits a refresh and lets its rejection escape, [the mutation enters the error state](https://github.com/TanStack/query/blob/b76051ab6375cda69c97be5651f04d88c93145ee/packages/query-core/src/mutation.ts#L370-L460) even after a successful write. Handle that read failure separately and offer to refresh the order. If confirmation itself is lost, reconcile the outcome according to the operation's contract. In the test, retry after a read failure and check exactly which request went out.

## Who checks what, and when?

- Locate where the application accepts a command. A disabled control cannot by itself guarantee one execution under synchronous reentry, keyboard submission, or a second trigger. Check invocation count, network request count, attempt identity, and confirmed server effects separately.
- Show pending and error states for the current attempt. Comparing two values captured by the same old closure cannot establish freshness. Earlier cleanup may release only its own pending state. If editing can continue during a save, preserve later input on success.
- Check whether required work survives the form unmounting. In TanStack Query v5, mutation-level handlers and handlers passed to individual `mutate` calls differ when an observer switches subscriptions. Assign confirmed writes to an owner that can outlive the form when needed. Test both a new submission and a reopened form with no second submission.
- Plan for conflicts in optimistic updates. Restoring a whole old snapshot can erase a subsequent successful write. Undo only the change that belongs to this attempt or reconcile with confirmed state under project rules.

**Proof.** Release A₁ while A₂ is pending, then in another run after A₂ finishes. Repeat with failure. Exercise ordinary success and failure for the active attempt so a solution that ignores every response cannot pass.

[Consecutive TanStack Query mutations](https://tanstack.com/query/v5/docs/framework/react/guides/mutations#consecutive-mutations) · [Async completion order in React](https://react.dev/reference/react/useTransition#my-state-updates-in-transitions-are-out-of-order) · [Grafana's autosave queue](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.ts#L231-L298)
