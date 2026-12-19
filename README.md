# Production React

[![Check skill](https://github.com/Dankosik/production-react/actions/workflows/check.yml/badge.svg)](https://github.com/Dankosik/production-react/actions/workflows/check.yml)

**Coding agent skills for React with TypeScript.** They help an agent choose between implementations that both work today, then verify whether the next change preserves the user's work.

A save completes after someone has reopened the same editor. Should the application refresh the list? Close the dialog? Show the error? Three decisions, each with a different owner. The [async completion guide](skills/react-coder/references/completion.md) separates them, including what happens when a confirmed write is followed by a failed refresh.

## Skills

This repository ships two skills split by invocation mode:

- **Model-invoked — [`react-coder`](skills/react-coder/SKILL.md)**: React + TypeScript engineering invariants for implementation, refactoring, and interaction tests. Loaded automatically by the agent when a task fits, or invoked by hand.
- **User-invoked — [`react-review`](skills/react-review/SKILL.md)**: Two-axis diff review (**Behavior & Verification** vs **API & Depth**) dispatched to parallel fresh-context subagents. Sets `disable-model-invocation: true` so it carries zero always-loaded context cost and runs only when you invoke it.

## Install

Install with the [Skills CLI](https://github.com/vercel-labs/skills) from the project where you want to use them:

```sh
npx skills add Dankosik/production-react
```

Or install a single skill:

```sh
npx skills add Dankosik/production-react --skill react-coder
npx skills add Dankosik/production-react --skill react-review
```

You can also copy [skills/react-coder](skills/react-coder) and [skills/react-review](skills/react-review) directly into your agent's skills directory. Keep each skill's `SKILL.md`, `agents/`, and `references/` together. The development dependencies in this repository are only for validating the skills and examples.

## Try it

> Use `react-coder` to add a refresh error to this list. Keep the last authorized result and keyboard focus on the same row. Show how the behavior changes if access is revoked.

> Run `/react-review` against `main` on this dialog change. A save is pending when the user switches accounts, then returns.

> Use `react-coder` to simplify this component API. Compare the existing call with a new help-link alternative. Keep the ordinary caller easy to read and show an invalid call the types should reject.

## What `react-coder` covers

The [entry point](skills/react-coder/SKILL.md) defines shared leading vocabulary and routes to nine focused decision guides, each linking a symmetric tested TS/TSX worked example under `references/examples/` only when that case applies:

| Decision | Guide | Worked example |
| --- | --- | --- |
| What does the compiler actually guarantee? | [Types at the trust boundary](skills/react-coder/references/input-types.md) | [Keep, clear or replace](skills/react-coder/references/examples/input-types.md) |
| Should callers pass a handler, a mode, or a slot? | [Component APIs & seams](skills/react-coder/references/caller-contract.md) | [Retry button or slot](skills/react-coder/references/examples/caller-contract.md) |
| Where should a function, component, or hook live? | [Responsibility & depth](skills/react-coder/references/responsibility.md) | [Decisions in a job row](skills/react-coder/references/examples/responsibility.md) |
| When should an error replace existing content? | [View states & TSX](skills/react-coder/references/view-state.md) | [Refresh failure](skills/react-coder/references/examples/view-state.md) |
| Who owns a draft, route parameter, or server snapshot? | [State ownership & drafts](skills/react-coder/references/drafts.md) | [When should the field reset?](skills/react-coder/references/examples/drafts.md) |
| Why should this work run now? | [Render, events & effects](skills/react-coder/references/synchronization.md) | [Watching a folder](skills/react-coder/references/examples/synchronization.md) |
| What can a late response still change? | [Async completion authority](skills/react-coder/references/completion.md) | [Rename and reopen](skills/react-coder/references/examples/completion.md) |
| How can the user continue after failure? | [Recovery & focus](skills/react-coder/references/recovery.md) | [Field associations](skills/react-coder/references/examples/recovery.md) |
| Which mistake would make this test fail? | [Interaction tests](skills/react-coder/references/verification.md) | [Two invalid fields](skills/react-coder/references/examples/verification.md) |

When two materially different component or hook seams compete, [Design It Twice](skills/react-coder/references/design-it-twice.md) compares diverging fresh-context candidates on the same contract and grounded follow-up. Routine work needs no extra roles or agents.

## Evidence and limits

[Engineering notes](docs/engineering-notes.md) hold the upstream PR provenance, platform references, and rationale behind the guides (kept outside `skills/` so agent context stays free of bibliography noise). The [evaluation guide](docs/evaluation.md) gives maintainers a way to test whether an agent makes better choices with the skill.

CI validates every skill's frontmatter, `agents/openai.yaml` invocation sync, local link graph, and reachability, then extracts the TypeScript and TSX examples from `skills/react-coder/references/examples/`. It checks them with TypeScript 5.9 and 7 (including `--exactOptionalPropertyTypes`), exercises invalid calls, and runs DOM and async tests against pinned dependencies. The checks cover specific behaviors; they do not measure model quality, screen reader announcements, or browser layout.

## Contribute

Use Node.js 22.12 or later on the 22.x line to match CI. From a fresh checkout, run

```sh
npx --yes pnpm@10.33.0 install --frozen-lockfile --ignore-scripts
npm test
```

Edit examples in `skills/react-coder/references/examples/`. The [validator and extractor](scripts/examples.mjs) checks all skills and writes modules under `tests/generated/` for the [tests](tests). When proposing a rule, include the observed failure it prevents and a situation where another choice makes sense, and put external links in [engineering notes](docs/engineering-notes.md).

Inspired by [Production Rust](https://github.com/Dankosik/production-rust). Licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your option.
