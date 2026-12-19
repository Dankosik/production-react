# Interaction tests & verification

Write **red**-capable tests at the smallest **seam** that exposes the real
user or contract consequence.

- **Mutation Mental Test & smallest seam**: invert or remove the guard under test
  and name the assertion that must turn **red**. Match layer to consequence: pure
  functions for decoding, DOM + Testing Library accessible queries (`getByRole`,
  `toHaveAccessibleDescription`, `toHaveFocus`) for Tab order, resets, and ARIA,
  observed real requests for POST counts/bodies, and server evidence for server
  effects. Keep the behavior under test real and exercise an existing caller when
  verifying compatibility.
- **Assert initial presence & ordinary success paths**: asserting only that an
  error is absent after editing passes on a form that never rendered it — assert
  the error first, then its removal and the survival of unrelated errors. Pair
  every stale-error or race suppression test with an active success and active
  error path so a bug that suppresses all responses cannot pass.
- **Deterministic async settle order (deferred promises)**:
  1. Observe request A starting and hold it with a deferred promise (test
     controlled close/reopen and Escape during submission separately).
  2. Create competing state B (new input, reopened same entity, or second
     request) and check submission availability before A settles; seed distinct
     cache entries when scope ownership matters.
  3. Settle A with success and failure in both orders (`A₁` before and after
     `A₂`). Wait for evidence of processing before asserting absence, type
     another character without clicking, and assert text, focus, messages, and
     the original cache record.
  4. Test synchronous reentry separately from double-click and retry after
     failure — they exercise distinct commit and promise boundaries.
- **Independent expectations, fake timers & `StrictMode`**: derive expected
  values from an independent source of truth, use fresh caches per test, and use
  fake timers rather than wall-clock sleeps. Wrap subscription/timer tests in
  `React.StrictMode`. Verify canceled work has no effect after unmount while
  required background work (such as a pending autosave) still completes.

Worked example (open only if testing multi-field error preservation and focus): [What happens to the other field?](examples/verification.md).
