# Review the API as a caller

Work read-only in a fresh context. Predict the outcome from the task and a real call before checking the implementation.

Can a wrong call compile through a spread, a narrowed alias or a wrapper over a union? Can callers express a legitimate zero, absence or two independent links? Check what a callback receives, who awaits it and whether a parent can decline a transition.

Follow an existing call through to the native element. Check form behavior, accessible name, state, ref and handlers. Challenge extra props or modes only when you can show a mistake or an avoidable burden.

For each blocking finding, give file and line, a minimal failing call, expected versus actual outcome and the smallest type, signature or documentation fix. Separate compiler evidence from runtime hypotheses, keep advisory notes separate from blockers, and omit taste trivia. Name any unresolved product choice and its consequences.

End with exactly one verdict: **FAIL** for any anchored API blocker, **NEEDS_INPUT** for an unresolved product choice or missing compatibility evidence without a proven blocker, or **PASS** when no API blockers remain.
