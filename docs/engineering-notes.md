# How to read the recommendations

A platform contract, a project's policy, and a maintainer's preference answer different questions. Check the behavior guaranteed by the installed version, then compare actual call sites. In review, look for the cost that changed a maintainer's mind. Follow a suggestion through to the merged code before treating it as evidence.

## Keep the meaning of the call visible

**An optional command can still receive an event.** A Retry callback typed `() => void` may be implemented by a function with a default parameter. Passing that callback straight to `onClick` supplies a click event and overrides the default. The [component API example](../skills/react-coder/references/component-api.md) invokes the command explicitly. The [test](../tests/checks.test.tsx) asserts both invocation count and the empty argument list. When consumers actually need the event, give the callback the appropriate event type.

**Absence can carry the whole transition.** In Excalidraw, [a reviewer wanted to prevent stale toast settings](https://github.com/excalidraw/excalidraw/pull/5427#discussion_r917788645). The merged [type](https://github.com/excalidraw/excalidraw/blob/a7153d9d1d550f71bd8b1218f6e8245f043bc539/src/types.ts#L148) and [close handler](https://github.com/excalidraw/excalidraw/blob/a7153d9d1d550f71bd8b1218f6e8245f043bc539/src/components/App.tsx#L552-L558) clear the whole object. A single null is expressive when the values always disappear together.

**Independent choices must remain possible.** In Sentry, a stat's label and value can each link to a different destination. [The review](https://github.com/getsentry/sentry/pull/131075#discussion_r4597057061) found that content arrived twice. [The author separated behavior and content](https://github.com/getsentry/sentry/pull/131075#discussion_r4597841126). The [test](https://github.com/getsentry/sentry/blob/bb9b415a9e2a64306c5e7a7b6f3188d1663d53bc/static/app/components/core/entityHeader/entityHeader.spec.tsx#L551-L577) checks both destinations and Tab order. A union forbidding the second link would have removed valid behavior.

## Check the consumer's cost of composition

Gutenberg reviewers [anticipated an expanding set of flags](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3200413375). A [real caller example](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3207011410) showed that free composition would duplicate private layout and pagination details. Exposing a [Footer](https://github.com/WordPress/gutenberg/pull/71173#issuecomment-3209640416) made the [composed version](https://github.com/WordPress/gutenberg/blob/e1b2e352994ea47522c0613292db3e92ce7b81b9/packages/dataviews/src/components/dataviews/stories/index.story.tsx#L179-L192) viable. The [changelog](https://github.com/WordPress/gutenberg/blob/e1b2e352994ea47522c0613292db3e92ce7b81b9/packages/dataviews/CHANGELOG.md#L3-L18) records the compatibility cost of reversing the first design.

Try the common call and the exception before adding a generic slot. A component that hides an entire interaction can make composition cheaper. A function can also suffice. In Mattermost a reviewer [suggested a shared hook](https://github.com/mattermost/mattermost/pull/35591#discussion_r3002064920) for icon handling. The resulting [plain function](https://github.com/mattermost/mattermost/blob/4255e31412918b85e37cd9ec4bbc0e844aca3cf7/webapp/channels/src/components/settings_sidebar/settings_sidebar.tsx#L29-L44) works in both a class and a function component.

## Follow state through time

**A URL and a draft can legitimately diverge.** Sentry [pinned a default range while paging](https://github.com/getsentry/sentry/pull/130473). This reset unsubmitted dates. The [fix](https://github.com/getsentry/sentry/pull/130601) distinguished the displayed interval from a change to the URL string. The [regression test](https://github.com/getsentry/sentry/blob/139e84af8960da7e99ae4344ef211e17881e1c09/static/gsAdmin/views/invoiceComparison.spec.tsx#L151-L179) verifies both typed input and navigation. The [state example](../skills/react-coder/references/state-ownership.md) shows when a keyed reset is appropriate and what it discards.

**A successful operation can leave a failed observer.** The [TanStack Query example](../skills/react-coder/references/async-actions.md) distinguishes a confirmed write from a subsequent refresh that rejects. The tests exercise observer replacement, unsubscribe, and callback failure. The underlying server's exactly-once behavior requires separate evidence.

**A fulfilled form Action can represent a rejected edit.** Returning validation data from an Action can cause [React to reset uncontrolled fields](https://react.dev/reference/react-dom/components/form). The [extension tests](../tests/extensions.test.tsx) check the lost value and two ways of preserving it. A correctly typed response cannot prove that the user can still fix a field.

## Test what happens next

Gutenberg's [deletion review](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3861146662) caught unconditional focus movement on failure. The [agreed compromise](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3862605603) targeted Add on success and the surviving row's action on failure. The [test review](https://github.com/WordPress/gutenberg/pull/80306#discussion_r3870044126) explains why checking only that Add lost focus would accept focus on the document body. The [final test](https://github.com/WordPress/gutenberg/blob/58a6666f3b46eb129d99aa1ab2008564a23dd03b/test/e2e/specs/admin/guidelines.spec.js#L536-L618) names the actual targets. The particular button is a product choice. The habit of identifying the next usable control transfers across applications.
