# Self-review after the first passing checks

Stay in the current session and review the changed area. Focus on the actual risk introduced by the change. Establish correctness before polishing readability. Give a separate editor the verified snapshot if one is assigned.

## Test the edge of the promise

What can break while the demonstration still looks right? For a race fix, settle both operations. For a form correction, edit one field after another has failed. For a list, try an empty page in an incomplete result. After moving a button, check form submission and actual focus. For an effect, change a dependency and unmount. At a data boundary, try an existing valid input and a relevant invalid one.

Distinguish symptom removal from a successful action. Disabling all navigation also prevents a duplicate redirect. For an in-scope defect, reproduce it with a regression and fix its cause. Report out-of-scope risks separately.

## Then reread the call and implementation

Can a reader at the call site predict where to make the next change? Remove a duplicate representation of a fact when it has no independent transition. Bring a short rule back next to JSX if extraction split a single command. Separate responsibilities if callers are coordinating cleanup and retries themselves. Follow the project's comment conventions.

Stop polishing when the next edit would change the contract or express only a personal preference. Check the final diff and relevant tests. Name any unverified behavior that could affect the decision.
