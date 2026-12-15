# Design the public contract

Show the choice in a real call and, if available, the most different second caller. Keep the existing imports, defaults, DOM roles, focus, form state and callback order that consumers rely on.

Who supplies the value and who accepts the transition? A parent can dismiss a notification through `onDismiss()`. For a controlled dialog, show how the parent can decline `onOpenChange(false)`. Add a reason only if it changes that decision.

For an async action, distinguish request, start, confirmation and refresh. What could the caller safely do on the next line after awaiting this callback? A name that suggests success too early can lead to discarding an unsaved draft. Define what callers can rely on after rejection, departure or a target change. A hook should own any fragile sequence of resets, key checks and cleanup common to its callers.

For a shared control, compare a new mode with composition. Trace the ref, ID, accessible name and keyboard handlers to the native element.

Return the smallest useful interface, an ordinary call, a consequential misuse and the disputed transition's outcome. Cover migration for existing callers. Leave private mechanics open. Prototype only when requested and within the assigned scope.
