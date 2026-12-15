# Which branch wins?

Check access before showing protected data. Keep label choices near the control. `canSubmit` can name a domain rule. `showContent` can obscure a simple `items.length > 0`.

## Should a refresh error replace the list?

Distinguish a missing response from a confirmed empty list. Require authorized rows, safe error text, meaningful link names and stable IDs unique among siblings.

Validate each ID as a single route segment, such as a UUID. Encoding still lets [`.` and `..` change the path](https://url.spec.whatwg.org/#double-dot-path-segment). Use the router's link builder when its rules differ.

Suppose a failed refresh must leave the last result usable. Handle initial failure separately from an error with data. If every failure blocks access, return on error first. Withdraw unauthorized rows immediately when scope changes.

A replacement link can look identical after losing focus. Focus a link, fail the refresh and check the message, focus and next action. Reorder rows while editing one. Keep keys attached to records, shared fields and subscriptions in stable positions, and ordinary hooks above early returns. Split components for distinct lifetimes.

## What does an empty result prove?

- `count && …` can render zero. Use `count > 0` to control visibility. Preserve zero as a metric.
- A stalled cursor proves neither absence nor a final total. Say which pages the result covers.
- Associate rows with the query that produced them. Keep useful controls available during refresh where appropriate.

Clear a search with no matches before the next request starts. The old empty result says nothing about the whole collection. A Mattermost reviewer [suggested returning the fetched term](https://github.com/mattermost/mattermost/pull/39500#discussion_r4475115434). The [merged hook](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/use_global_attributes_listing.ts#L113-L119) omits it and the [table still uses current input](https://github.com/mattermost/mattermost/blob/c7ae9d590d359d295ed1d11454ca00f3c1c04b72/webapp/channels/src/components/admin_console/global_attributes/global_attributes_table.tsx#L614-L640) for its empty message.

[State preservation](https://react.dev/learn/preserving-and-resetting-state) · [Conditional JSX](https://react.dev/learn/conditional-rendering) · [List keys](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
