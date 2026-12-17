# Interaction tests & the Mutation Mental Test

Which mistake would this test catch? Apply the **Mutation Mental Test**: invert or remove the guard and name the assertion that must turn red. Use the smallest boundary that exposes the consequence: parsing needs only a pure function; Tab order, resets and **accessible queries** (`getByRole`, `toHaveAccessibleDescription`, `toHaveFocus`) need a DOM; observe real requests for POST counts and bodies; server effects need server evidence. Preserve required test layers and avoid mocking away the behavior under test.

A missing error after an edit also fits a form that never showed it. Assert the error first, then check its removal and the survival of unrelated errors. Exercise the real owner and response path.

## Deterministic async settle order (`deferred promises`)

1. Observe request A starting and hold its response with a **deferred promise**. For controlled reopening, render closed and open separately. Test Escape during submission separately.
2. Type different text in B. Check submission availability before A settles. Seed distinct cache entries when their ownership matters.
3. Release A with success or failure. Wait for evidence of processing before asserting absence. Type another character without clicking. Check text, focus, messages and the original record. Repeat without switching to prove current errors still appear.
4. Vary completion order when attempts can overlap. Synchronous reentry, double-click and retry after failure exercise different promises.

Use independent expectations, fresh caches and **fake timers** rather than wall-clock sleeps. Exercise `React.StrictMode` repeated setup when relevant. After leaving, canceled work should have no effect and required work such as a [pending autosave](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.test.ts#L389-L414) should complete. Keep the behavior under test real. For compatibility, exercise an existing caller.

Worked example (open only if testing multi-field error preservation and focus): [Two invalid fields](interaction-tests.md).

[Testing Library](https://testing-library.com/docs/user-event/intro/) · [Gutenberg focus tests](https://github.com/WordPress/gutenberg/blob/58a6666f3b46eb129d99aa1ab2008564a23dd03b/test/e2e/specs/admin/guidelines.spec.js#L536-L618)
