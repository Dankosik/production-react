# Coordinating the work

Use this reference when coordinating design, independent checks, or several candidates. The task and repository workflow determine mandatory stages. Preserve them even for a small diff. None of these materials grants permission to expand scope, create branches, launch agents, or publish results.

## How much process is useful?

- For a local change with a known owner and an existing way to verify it, implementation, the applicable tests, and a [self-check](post-green-audit.md) may suffice. A label change rarely warrants two implementations.
- For a shared API, examine real callers before settling on props. The [architect](api-architect.md) decides what needs a stable contract. The [API critic](api-critic.md) looks for an invalid use the contract accepts or a supported use it breaks.
- When the API is clear and behavior carries the risk, prioritize [implementation review](mech-critic.md) and an [independent test](whitebox-test-author.md). Preserving a draft across an organization change can have greater consequences than a large mechanical file move.
- If two materially different ways to assign responsibilities remain, compare their call sites and one follow-up requirement first. Building both is worthwhile when the remaining uncertainty justifies the cost and the task and environment permit it.

## Preserve independence

When delegation is authorized, give each participant a **fresh context without the author's history**. Supply the goal, fixed revision or snapshot, location, scope, permissions, contract, relevant primary sources, and raw results. Assign just their phase. Preserve reported symptoms, required reproductions, and expected behavior. Withhold the author's diagnosis, preferred solution, expected verdict, and self-review. If independent review is unavailable, label your check as a self-review and leave required external review pending.

Give candidates the same contract and environment. Isolate their changes. One author can write implementation and tests together. On the other branch, an independent test author and critic can work from the same implementation snapshot without seeing each other's work. Compare implementations against the same final checks. When evaluating instructions, hold the process constant too.

## Combine the results

Exchange only tests of public behavior that transfer without tailoring. Run both directions on unchanged candidates or explicitly identify what could not be checked. [Compare the results](design-synthesizer.md), resolve genuine discrepancies, then [investigate gaps in the tests](mutation-triage.md). An environment failure gives neither candidate a win.

Share paths to the fixed inputs and raw results. Reuse a check only when the code, tests, dependencies, configuration, command, target and environment match. After a fix, rerun affected checks. For a separate [revision pass](revision-pass.md), provide a passing snapshot and freeze the tests. Confirm that the final diff, configuration, and results describe the same version. Apply the project's required final review to the assembled change. Report the behavior change, the limits of the evidence, and remaining risks.
