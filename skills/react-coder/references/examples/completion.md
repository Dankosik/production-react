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

Here `save` maps business failures and safe diagnostics; rejection means `unconfirmed`. `markStale` is synchronous, non-throwing, and targets an authorized cache. Include the original store/tenant in the cache key when IDs repeat across stores, and recheck access after an identity change.

[Decision guide](../completion.md)
