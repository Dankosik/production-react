# Choosing between implementations

Compare fixed candidates read-only. Use the original goal, constraints, both sets of files, and observed check results. For an independent assessment, keep authorship and prior preferences hidden. Comparing implementations under the same skill cannot establish the effect of the instructions themselves.

## Establish compatibility first

Identify the common observable contract. Check transferable tests against both candidates. Separate the reasons for any discrepancy.

- Lost input, an incorrect action, an access violation, or a missing required outcome is a defect in the candidate.
- A test that demands an internal hook, class name, or intermediate event outside the contract has limited portability. Find an equivalent observation.
- Different library versions, a broken environment, or an unfinished run leave a question open. Missing evidence cannot establish success.

If both candidates violate an essential contract, report that neither is ready.

## Compare the cost of a change

Give both the same follow-up requirement. Identify who owns the change and predict the outcome before running it. Check the prediction against the implementation. Can a developer add an action without rewriting other menu items? Does moving a field change how a response is accepted? Would the change need a new context just to recover an already available value?

**Example.** A short component hides each decision behind four helpers. A longer one puts the condition next to its handler. For a change to one command, the longer version may be easier. If the same retry policy spans several forms, the advantage may shift to a shared owner.

Choose one coherent design or call a tie. Transfer only compatible improvements backed by evidence. A counterexample test may be more valuable than the other implementation's code. Explain which mechanisms are incompatible, what to recheck after transfer, and what would change the verdict.
