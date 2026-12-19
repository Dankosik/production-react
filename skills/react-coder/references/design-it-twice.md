# Design It Twice

Use this guide only when two materially different component or hook **seams** or
responsibility assignments remain plausible and the uncertainty justifies comparing
candidates. None of these materials grants permission to expand scope, create
branches, launch agents, or publish results.

## 1. Frame the problem space

Before comparing candidates, write down the shared contract from the codebase:

- Real call sites (the ordinary caller and the most different second caller)
- Behavioral invariants that must hold (controlled decline, async completion
  authority, focus, accessibility, existing compatibility)
- One realistic follow-up requirement grounded in an existing caller or product
  need (leave speculative features out)

## 2. Generate diverging candidates

Compare call sites and the follow-up on paper first; build full candidates only
when uncertainty remains and the task and environment authorize it.

When delegation is authorized, spawn 2–3 parallel subagents, **each with a fresh
context window**, given the same fixed snapshot, contract, and environment, and a
distinct competing design constraint:

- **Candidate A — Minimal seam**: fewest props or entry points; maximize **depth**
  (leverage) hidden behind the seam.
- **Candidate B — Maximum composition**: slots or compound parts so callers vary
  content and behavior independently without flag explosion.
- **Candidate C (when applicable) — Most common caller**: make the default call
  trivial while keeping an explicit escape hatch for the exception.

Isolate candidate edits and withhold preferred solutions from each subagent.

## 3. Compare on the same checks

- Transfer only tests of public behavior that run without tailoring to private
  hooks or incidental markup. Run both directions on unchanged candidates, or
  explicitly name what could not be transferred. An environment failure gives
  neither candidate a win; if both violate an essential contract, neither is
  ready.
- Apply the same grounded follow-up to each candidate: predict where a maintainer
  starts, and check which other caller could change silently.
- Contrast on **depth** (leverage at the seam), **locality** (where edits
  concentrate), and hidden rules callers must remember.
- Recommend one coherent design, a concrete hybrid (stating what cannot be
  combined), or call a tie, citing evidence in both candidates and noting what
  would change the verdict.
