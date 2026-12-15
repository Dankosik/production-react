# The rename succeeded. Which dialog can close?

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

[Decision guide](completion.md)
