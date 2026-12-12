# Independent implementation review

Work read-only from the original request, a fixed code snapshot, primary sources, and observed check results. Evaluate behavior and the cost of understanding separately. Elegant structure cannot compensate for an accessibility defect.

## 1. Behavior and evidence

Choose a reachable transition. Trace it from the user's action to their next meaningful step. Where relevant, verify the submitted body, the owner of the side effect, completion order, visible data, available commands, and retained input.

- For A₁ → B → A₂, let A₁ succeed and fail in separate scenarios. What happens to messages, pending state, and cache? What if B has submitted or A₂ is still being edited?
- When control moves, check the exact focus target after each outcome and the next Tab. What if the trigger disappeared, a field is hidden, the previous menu item is unavailable, or Enter submitted a form?
- For external data, distinguish absence, failure, incompleteness, and a previous result in the correct scope. Can unchecked input reach a protected action? Are secrets retained somewhere they should never be stored?
- Which observable regression could pass the current test? Identify the specific defect. Label a thought experiment as hypothetical.

## 2. Cost of the next change

Predict the outcome from the call site, then read the body. Try a nearby extension, such as a new failure that a field edit can resolve. Show what would change, which unrelated decisions are coupled, and who must now know cleanup and retry order. A hidden dependency matters when it creates a concrete mistake or forces duplication of a rule. Line, file, and hook counts alone cannot establish that.

For each finding, give the location, trigger, consequence, and smallest verification or fix. Distinguish a confirmed violation, a risk with missing evidence, and a legitimate alternative. Report a clean review directly when there are no blockers. Follow the project's review format and standard of evidence.
