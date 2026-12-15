# What belongs together?

Follow one action from permission to outcome. If its condition, handler and JSX are far apart, bring them together. Try the same file first.

Keep the operation owner responsible for accepting a command. Several controls may trigger it.

Keep a clear local branch inline. A separate component earns its place when it owns confirmation, a reason for unavailability or repeated behavior. Check that refs, handlers and keyboard behavior reach the real element after extraction.

## What would callers have to remember without this boundary?

- Keep a clear expression near its use. Name a pure function when its name lets readers use a rule without reconstructing the steps. Share a decision when the cases should change together. Keep [parallel expressions](component-boundaries.md#which-number-should-the-row-display) when their difference makes an exception visible.
- Extract a component when a section has its own visibility rules and interactions. Avoid a forwarding layer that leaves every decision in the parent.
- Use a hook when it owns setup, replacement and cleanup. Each call has separate local state. Calls can share context, an [external store](https://react.dev/reference/react/useSyncExternalStore) or a cache.
- Lift a shared selection or attempt to the nearest common owner with the right lifetime. A single handoff rarely warrants a new store.

Keep component types stable when state must survive. Defining a component inside its parent creates a new type each render. Use module scope or inline static JSX. Preserve existing exports and build boundaries. Check whether each app can afford a shared runtime dependency.

[Mattermost menu review](https://github.com/mattermost/mattermost/pull/29917#discussion_r1937635791) · [Merged code](https://github.com/mattermost/mattermost/blob/502506a5171b03381d49dcb52985d8d498cce8fc/webapp/channels/src/components/sidebar/sidebar_header/sidebar_team_menu.tsx#L232-L277) · [A plain function](https://github.com/mattermost/mattermost/blob/4255e31412918b85e37cd9ec4bbc0e844aca3cf7/webapp/channels/src/components/settings_sidebar/settings_sidebar.tsx#L29-L44) · [Custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
