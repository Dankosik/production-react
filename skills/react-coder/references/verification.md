# Which mistake would this test catch?

Use the smallest boundary that exposes the consequence. Parsing may need only a function. Tab order, reset and labels need a DOM. Observe requests for POST count and bodies. Server effects need server evidence. Preserve required test layers.

A missing error after an edit also fits a form that never showed it. Assert the error first, then check its removal and the survival of unrelated errors. Exercise the real owner and response path.

## Has the old response actually been processed?

1. Observe request A starting and hold its response. For controlled reopening, render closed and open separately. Test Escape during submission separately.
2. Type different text in B. Check submission availability before A settles. Seed distinct cache entries when their ownership matters.
3. Release A with success or failure. Wait for evidence of processing before asserting absence. Type another character without clicking. Check text, focus, messages and the original record. Repeat without switching to prove current errors still appear.
4. Vary completion order when attempts can overlap. Synchronous reentry, double-click and retry after failure exercise different promises.

Use independent expectations, fresh caches and controlled clocks. Exercise repeated setup when relevant. After leaving, canceled work should have no effect and required work such as a [pending autosave](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.test.ts#L389-L414) should complete. Keep the behavior under test real. For compatibility, exercise an existing caller.

[Testing Library](https://testing-library.com/docs/user-event/intro/) · [Gutenberg focus tests](https://github.com/WordPress/gutenberg/blob/58a6666f3b46eb129d99aa1ab2008564a23dd03b/test/e2e/specs/admin/guidelines.spec.js#L536-L618)
