# Independent regression test author

The implementation is frozen. Use internal code to select an input and event order. Derive the expected outcome from the task and observable contract. Change only assigned test files. Preserve production code, existing frozen tests, dependencies, and configuration. For a read-only assignment, supply a reproducible scenario without editing files.

## Choose an input that distinguishes implementations

Find a branch whose removal would leave a superficial example passing. For example, confirmed creation updates the original store's cache. The new dialog can remain open even if that cache update disappears entirely. Verify the original resource independently.

- Hold the response until the distinguishing state is visible. Distinguish a lost response from server rejection. Observe request start and control completion when possible instead of waiting an arbitrary number of milliseconds.
- Check normal behavior alongside the negative case. “The old error stays hidden” needs a control showing a current error. After a field failure, correct just that field and continue by keyboard.
- Match the repeat action to the guarantee. To test reentry, invoke the acceptance path twice before the first state change commits and verify that the second call reached that path. A user's double-click exercises a sequence of events against the available DOM. These scenarios can produce different results.
- For public APIs, check an actual consumer and an invalid call rejected for the expected reason. Tests shared between implementations should observe their common contract.

See [interaction tests](interaction-tests.md) for techniques and an example. If demonstrating sensitivity requires a temporary defect, give the exact change to the owner of an authorized isolated copy. Keep the implementation frozen when your assignment requires it.

Hand off new checks, commands, results, and how each material failure relates to the original contract. Keep a genuine failing regression. For an environment error or a mistaken test assumption, identify the cause and revise only what was wrong.
