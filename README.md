# Production React

[![Check skill](https://github.com/Dankosik/production-react/actions/workflows/check.yml/badge.svg)](https://github.com/Dankosik/production-react/actions/workflows/check.yml)

**A coding agent skill for React with TypeScript.** It helps an agent choose between implementations that both work today, then check whether the next change will preserve the user's work.

A save completes after someone has reopened the same editor. Should the application refresh the list? Close the dialog? Show the error? Three decisions, each with a different owner. The [async actions guide](skills/react-coder/references/completion.md) walks through the distinction, including what happens if a confirmed write is followed by a failed refresh.

## Install

The skill is plain Markdown. Install it with the [Skills CLI](https://github.com/vercel-labs/skills) from the project where you want to use it.

```sh
npx skills add Dankosik/production-react --skill react-coder
```

You can also copy the entire [skills/react-coder](skills/react-coder) directory into the skills directory supported by your agent. Keep `SKILL.md` and `references/` together. The development dependencies in this repository are only for checking the examples.

## Try it

> Use $react-coder to add a refresh error to this list. Keep the last authorized result and keyboard focus on the same row. Show how the behavior changes if access is revoked.

> Use $react-coder to review this dialog. A save is pending when the user switches accounts, then returns. Trace the old success and error paths. Identify what a test would have to observe to catch a regression.

> Use $react-coder to simplify this component API. Compare the existing call with a new help-link alternative. Keep the ordinary caller easy to read and show an invalid call the types should reject.

## What the skill covers

The [entry point](skills/react-coder/SKILL.md) pairs each decision guide with a separate, tested example. Start with the guide and open the example when the concrete case applies.

| Decision | Guide |
| --- | --- |
| What does the compiler actually guarantee? | [Type design](skills/react-coder/references/input-types.md) |
| Should callers pass a handler, a mode, or a slot? | [Component APIs](skills/react-coder/references/caller-contract.md) |
| Where should a function, component, or hook live? | [Component boundaries](skills/react-coder/references/responsibility.md) |
| When should an error replace existing content? | [Branch order in TSX](skills/react-coder/references/view-state.md) |
| Who owns a draft, route parameter, or server snapshot? | [State and identity](skills/react-coder/references/drafts.md) |
| Why should this work run now? | [Render, events, and effects](skills/react-coder/references/synchronization.md) |
| What can a late response still change? | [Async actions](skills/react-coder/references/completion.md) |
| How can the user continue after failure? | [Recovery and focus](skills/react-coder/references/recovery.md) |
| Which mistake would make this test fail? | [Interaction tests](skills/react-coder/references/verification.md) |

Nine additional [workflow and review briefs](skills/react-coder/references/pipeline.md) support API design, independent review, regression testing, comparison, and editing. The agent follows your project's permissions and workflow. Routine work needs no team of agents.

## Evidence and limits

[Engineering notes](docs/engineering-notes.md) connect the examples to decisions in mature applications. The [evaluation guide](docs/evaluation.md) gives maintainers a way to test whether an agent makes better choices with the skill.

CI extracts the TypeScript and TSX examples from the skill itself. It checks them with TypeScript 5.9 and 7, exercises invalid calls, and runs DOM and async tests against pinned dependencies. The checks cover specific behaviors. They do not measure model quality, screen reader announcements, or browser layout.

## Contribute

Use Node.js 22.12 or later on the 22.x line to match CI. From a fresh checkout, run

```sh
npx --yes pnpm@10.33.0 install --frozen-lockfile --ignore-scripts
npm test
```

Edit examples in the Markdown. The [extractor](scripts/examples.mjs) writes modules under `tests/generated/` for the [tests](tests). When proposing a rule, include the failure it prevents and a situation where another choice makes sense. Cite a primary source or a reproducible example.

Inspired by [Production Rust](https://github.com/Dankosik/production-rust). Licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your option.
