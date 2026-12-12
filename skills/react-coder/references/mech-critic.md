# Independent implementation review

Review the request, fixed snapshot, primary sources and raw check results read-only in a fresh context. Keep two judgments separate.

## Behavior and evidence

Trace a reachable action from input and request body to the user's next step. What defect could pass the current checks?

- When A₁ finishes after A₁ → B → A₂, trace success and failure. Who owns the cache update, pending state, error and new input?
- After Enter, failure or removal of the trigger, where is focus? What receives the next Tab?
- Can the view distinguish absent, incomplete, failed or stale data? Check access scope, untrusted input and secret retention where relevant.

## Cost of the next change

Predict the outcome from the call, then inspect the body. Try one nearby extension. Identify any rule callers must duplicate or fragile ordering they must remember. File and hook counts alone establish neither.

Report location, trigger, consequence and the smallest check or fix. Distinguish confirmed defects, unverified risks and valid alternatives. Follow project review rules. Say when there are no blockers.
