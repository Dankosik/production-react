# Independent implementation review

Review the request, fixed snapshot, primary sources and raw check results read-only in a fresh context. Keep two judgments separate—never merge or re-rank findings across them.

## Behavior and evidence

Trace a reachable action from input and request body to the user's next step. Apply the Mutation Mental Test: what defect could survive the current checks?

- Where async actions or overlapping transitions apply (e.g. A₁ finishing after A₁ → B → A₂), trace both success and failure: who owns the cache update, pending state, error and new input?
- Where forms, dialogs or row removals apply, check where focus lands after Enter, failure or trigger removal, and what receives the next Tab.
- Can the view distinguish absent, incomplete, failed or stale data? Check access scope, untrusted input parsing and secret retention where relevant.

## Cost of the next change

Predict the outcome from the call site, then inspect the body. Try one nearby extension. Apply the Deletion Test: identify any rule callers must duplicate, any thin wrapper owning no decision, or any fragile ordering callers must remember. File and hook counts alone establish neither.

## Verdict & refutation

A blocking finding requires file and line, a reachable trigger (or two independently edited copies of one rule), actual versus expected outcome and the minimal fix or regression check. Separate advisory suggestions and omit style trivia. Refute false positives with direct evidence.

End with exactly one verdict: **FAIL** for any anchored blocker, **NEEDS_INPUT** for missing specification, policy or decisive evidence without a proven blocker (name who can resolve it), or **PASS** for zero blockers with sufficient evidence. A supported PASS without edits is complete. Follow project review rules.
