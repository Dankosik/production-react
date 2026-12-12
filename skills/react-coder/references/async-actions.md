# What can a late response change?

Separate the server outcome, the data to reconcile and the current screen's right to react. Start with the existing loader, cache or form.

## What does repetition mean?

- **Search.** Even identical text can represent different requests in A₁ → B → A₂. Keep obsolete results, errors and cleanup out of the new view. Propagate cancellation when supported and the work should stop. A [shared cache may still need the result](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation#default-behavior).
- **Retry.** Losing confirmation leaves a write uncertain. Stopping the wait cannot undo it. Follow the server contract for identity and reconciliation.
- **Add one more.** Two deliberate clicks can mean two commands. Deduplicating both loses intent.
- **Autosave.** Ignoring stale responses cannot order server writes. Check versions, queuing and which intermediate snapshots may be combined.

## The rename succeeded. Which dialog can close?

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

Here `save` handles business failures and safe diagnostics. Rejection means unconfirmed. `markStale` is synchronous, cannot throw and targets an authorized cache. If IDs repeat across stores, put the original store in the [cache key](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys). Recheck access after an identity change.

Guarding the entire completion with `isActive` can skip required invalidation. Omitting the check before `finish` lets the old save close a new form. Read current open state, session and attempt from the owner. Comparing two captured values cannot establish freshness. Clear only that attempt's pending state on every outcome and preserve newer edits.

Use existing handlers when they cover these responsibilities. If reconciliation awaits a refresh, recheck local authority afterward. Guard direct cache writes against newer versions. Roll back only the failed optimistic change or reconcile with confirmed data.

## Was the write confirmed before the refresh failed?

A receipt may already exist when refreshing the order fails. In [TanStack Query v5](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation), a rejection escaping `useMutation`'s awaited `onSuccess` can [put the mutation in the error state](https://github.com/TanStack/query/blob/b76051ab6375cda69c97be5651f04d88c93145ee/packages/query-core/src/mutation.ts#L370-L460). Handle the read failure separately. Offer to reload the order. Verify that retry sends only the read.

Choose an owner that outlives the dialog for work that must survive unmount. [Per-call and mutation-level handlers](https://tanstack.com/query/v5/docs/framework/react/guides/mutations#consecutive-mutations) behave differently when an observer switches. Check reopening with and without a new submission.

## What would expose a mistake?

Complete A₁ before and after A₂, testing success and failure. Check ordinary active outcomes too. A disabled button alone cannot enforce single execution across synchronous reentry, Enter and other triggers. Distinguish accepted commands, request count, attempt identity and confirmed server effects.

[React completion order](https://react.dev/reference/react/useTransition#my-state-updates-in-transitions-are-out-of-order) · [Grafana autosave](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.ts#L231-L298)
