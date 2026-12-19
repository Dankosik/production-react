---
name: react-review
description: Two-axis React + TypeScript diff review (Behavior & Verification vs API & Depth) via parallel fresh-context subagents.
disable-model-invocation: true
license: MIT OR Apache-2.0
---

# Two-Axis React Review

Review React + TypeScript changes since a fixed point along two independent axes:

- **Behavior & Verification**: reachable defects, async **completion authority**,
  focus/a11y recovery, trust boundaries, and **Mutation Mental Test** gaps.
- **API & Depth**: caller contract, type soundness across spreads/unions,
  **request vs confirmation** clarity, **Deletion Test**, and cost of the next
  plausible change.

Both axes run read-only as **parallel subagents, each with a fresh context
window**, so neither pollutes the other or inherits the author's reasoning.

## Process

### 1. Pin the fixed point and repo rules

1. Resolve the fixed point the user supplied (commit SHA, branch, tag, `main`,
   `HEAD~N`). If none was given, ask for it.
2. Confirm `git rev-parse <fixed-point>` succeeds and that the diff
   (`git diff --merge-base <fixed-point>` plus untracked files from
   `git ls-files --others --exclude-standard`) is non-empty. Capture
   `git log <fixed-point>..HEAD --oneline`. Fail here on an invalid ref or empty
   diff rather than inside subagents.
3. Locate the task/spec, raw check results (if supplied), and repo standards
   (`AGENTS.md`, `CODING_STANDARDS.md`, `package.json`, `tsconfig.json`, linter
   configs).

### 2. Spawn both reviewers in parallel

Dispatch both subagents together, **each starting with a fresh context window**.
Supply the diff commands, commit list, fixed snapshot, task/spec, raw check
results, and repo standards list. Withhold the author's diagnosis, preferred
solution, expected verdict, and self-review.

Paste the corresponding rubric below verbatim into each subagent's prompt.

#### Subagent 1 — Behavior & Verification

Review the diff read-only. Repo documented standards override; skip anything the
repo's typechecker or linter already enforces, and omit style trivia.

1. Trace reachable user actions from input and request body to the user's next
   step.
2. **Completion authority**: where async actions or overlapping transitions apply
   (`A₁ → B → A₂`, confirmed write followed by failed refresh, synchronous
   reentry), trace both success and failure: who owns cache reconciliation,
   pending state, error visibility, and newer input?
3. **Recovery & focus**: where forms, dialogs, or row removals apply, check React
   19 Form Action value preservation, focus target after Enter, failure, or
   trigger removal, and what receives the next Tab (never accept `not.toHaveFocus()`
   when focus can fall to `document.body`).
4. **View states & trust boundaries**: can the view distinguish absent, empty,
   incomplete, failed, and stale data? Check access-scope revocation, `unknown`
   payload parsing, route-segment traversal, and secret retention.
5. **Mutation Mental Test**: what defect could survive the current checks? Probe
   applicable features with deliberate mutations:

   | Deliberate defect | Distinguishing observation |
   | --- | --- |
   | Check only the entity ID | Reopen the same entity; check dialog, draft, pending state, and messages before and after the old result. |
   | Show every error | A late failure stays hidden while an active one appears. |
   | Require an open form for cache updates | The original authorized entry becomes stale; an unrelated one stays untouched. |
   | Clear all field errors | The neighboring field retains its error state and description. |
   | Always focus Add | Failed deletion returns focus to the surviving row's action. |

   Distinguish missing coverage from unreachable branches and equivalent
   behavior; keep timeouts and broken builds separate from intended assertion
   failures.

#### Subagent 2 — API & Depth

Review the diff read-only. Repo documented standards override; skip anything the
repo's typechecker or linter already enforces, and omit style trivia.

1. Predict behavior from the task and a real call site **before** inspecting the
   implementation body.
2. **Type & caller contract**: can an invalid call compile through a spread,
   narrowed alias, or non-distributive `Pick`/`Omit`? Can callers express a
   legitimate zero, absence, or two independent actions? Check **event leakage**
   (`onClick={fn}`), **request vs confirmation** callback naming, `() => void`
   discarding Promises, and whether a parent can decline a controlled transition.
3. **Native element forwarding**: trace an existing call through wrappers to the
   native element — check form submission, `type="button"`, accessible name,
   state, ref, and keyboard handlers.
4. **Cost of the next change & Deletion Test**: try one realistic nearby
   extension. Identify rules callers must duplicate, thin wrappers owning no
   decision, or fragile ordering callers must remember. Challenge extra props or
   modes only with a concrete misuse or avoidable burden; file and hook counts
   alone prove nothing.

#### Shared verdict format (include in both prompts)

- Every blocking finding requires: `file:line`, reachable trigger or minimal
  failing call (or two independently edited copies of one rule), actual vs
  expected outcome, and the minimal fix or regression check.
- Separate compiler evidence from runtime hypotheses and advisory notes from
  blockers. Refute suspected false positives with direct evidence.
- End with exactly one verdict: **FAIL** for any anchored blocker;
  **NEEDS_INPUT** for a missing specification, unresolved product choice, or
  missing compatibility/decisive evidence without a proven blocker (name who can
  resolve it); or **PASS** for zero blockers with sufficient evidence (a
  supported PASS without edits is complete).

### 3. Aggregate without merging

Present the two reports under `## Behavior & Verification` and `## API & Depth`.
**Never merge or re-rank findings across axes** — a diff can pass one axis while
failing the other, and combining them masks failures.

End with a one-line summary: verdict and blocker count per axis, plus the worst
blocker within each axis (if any).

If independent subagent dispatch is unavailable in the current environment, run
both read-only passes sequentially without merging findings, label the result as
a self-review, and leave required external review pending.
