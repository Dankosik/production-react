# Investigating defects that tests missed

First confirm that the original snapshot passes. Choose a minimal deliberate violation for each important claim. Review the existing checks first. If an actual mutation is warranted, apply it only in an authorized isolated copy, inspect the change, and restore the original snapshot before the next experiment. In read-only mode, describe the hypothesis. Never substitute code in the user's working copy or weaken a check for the demonstration.

| Change in the isolated copy | What should catch it |
|---|---|
| Compare only the entity ID after reopening | Reopen the same entity. Check that the new dialog stays open with the right draft, pending state, and messages both before and after the first attempt settles. |
| Display an error from any session | A late failure plus a positive control for an active form error |
| Require the original dialog to stay active before updating data | Invalidation of the original record and no change to the unrelated record in an authorized context |
| Clear every error when one field changes | Accessible description and status of the other field |
| Always move focus to Add | Actual focus on the surviving row's action after failure |

**Interpretation.** Count a defect as caught when the check fails for the intended reason. A broken build, timeout, or environment failure cannot establish the sensitivity of a behavior test. In a static type test, check for the intended diagnostic rather than an arbitrary compiler failure.

If the mutation survives, establish which observation is missing, whether the branch is reachable, and whether the contract actually changes. Add a minimal regression scenario for a real gap. Explain an equivalent alternative and avoid a contrived test. Handle any underlying production defect separately from checking test sensitivity. The number of caught examples is not an overall quality score.
