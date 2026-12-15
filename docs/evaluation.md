# Evaluating an agent with this skill

The repository checks exercise the examples. To measure changes in agent behavior, compare the same tasks with and without the skill.

## Design a fair comparison

Choose work from your own codebase that the agent has not already seen in the examples. Freeze the base revision, toolchain, dependencies, permissions, model configuration, time budget, and task wording. Run each attempt in a separate clean workspace. Keep normal project instructions in both conditions. Explicitly load the skill in one condition. Evaluate automatic discovery separately.

To evaluate a particular edit, give both groups the skill and vary only the passage under study. Check whether each agent actually read it. A passing example test establishes behavior in the fixture. Use unfamiliar tasks to judge transfer.

Before reading any candidate, define the public behavior and a small set of checks that fail on a known bad change. Keep the checks and the follow-up request hidden from the author. Include an ordinary success path so a solution that suppresses all responses cannot pass.

## Task ideas for the evaluator

| Initial task | Private follow-up and observation |
| --- | --- |
| Pick a conference title from approved translations in language order | In one follow-up, let the venue reorder languages. In another, allow an unapproved title only in the speaker's own language. Ask the reader to predict which title wins before editing. |
| Add a player that announces track changes | Replace the player while keeping the track number. Change the announcement volume separately. Check which source is active and which volume the next event uses. |
| Add a suggestions menu inside an editor panel | Have Escape dismiss suggestions before closing the panel. Check both focus targets, the draft and the number of accepted closes. Compare a product where one Escape should close both. |
| Add an expired state to exported files | Keep an exact filter for running jobs. Check that the new state has a label and an appropriate action. An unknown server value must never grant download access. |
| Add editing to a switchable side panel | Return to the first record while its old request is pending. Settle the two attempts in both orders. Check the original data, current input, error ownership, focus, and ability to continue. |
| Support a shareable catalog filter | Change page, submit the same query twice, or navigate back. Distinguish the draft from the applied filter. Try an acknowledgement after another keystroke. |
| Extend a shared action with a link option | Compare normal and invalid callers, native keyboard behavior, and whether an enclosing form submits. Then introduce a valid case with two independent actions. |
| Make a small change to a working control | Check whether a new hook, global store, or public prop solves a real problem. Include a task where the current control already satisfies the request. |

These are public examples. Use a different product scenario for a held-out evaluation.

## Judge the outcome

1. Ask a fresh reviewer to inspect anonymized changes against the original request and raw results. Identify reachable defects separately from preferences. Keep critical regressions visible.
2. Before running the code, ask a second reader to predict who owns the value, which event changes it, what remains after a failure, and where the next edit belongs. Compare the predictions with actual behavior.
3. Give another engineer or fresh agent the same unexpected follow-up on each candidate. Record first-attempt success, regressions, unrelated edits, elapsed time, and any hidden rule the reader had to rediscover.

Randomize presentation order. Preserve ties, failures, and inconclusive runs. Record what a helper lets callers forget and what it costs them to learn. Avoid rewarding line count or abstraction count. Keep selection, instruction quality, and extra reviewer time separate.

If benefits disappear on unfamiliar tasks, if changes cost more for equivalent clarity, or if a new material regression appears, hold rollout. When only the tests improve, consider retaining just the testing guidance.
