# Which defect should this test catch?

Choose a real action and the smallest boundary that exposes its consequence. A pure function may suffice for parsing a number. Tab order, form reset, and label association need a DOM. Observe the network boundary to verify POST count and request bodies. The actual number of server operations needs server evidence. Preserve the project's required test layers.

## A test that distinguishes two behaviors

This example uses Vitest with a DOM environment, React JSX, Testing Library, and jest-dom matchers. The form has errors for two independent fields. Editing the title should preserve the city error. Save the [TextField example](recovery-focus.md) beside the test as `recovery-focus.tsx`.

```tsx
import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { TextField } from "./recovery-focus";

function Draft() {
  const [draft, setDraft] = useState({ title: "A", city: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof draft, string>>>({
    title: "Already taken",
    city: "Choose a city",
  });

  function edit(field: keyof typeof draft, value: string) {
    setDraft(previous => ({ ...previous, [field]: value }));
    setErrors(previous => {
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  return (
    <form>
      <TextField
        label="Title"
        value={draft.title}
        hint="Up to 80 characters"
        error={errors.title}
        onChange={value => edit("title", value)}
      />
      <TextField
        label="City"
        value={draft.city}
        error={errors.city}
        onChange={value => edit("city", value)}
      />
    </form>
  );
}

it("keeps the hint and the other field's error after an edit", async () => {
  const user = userEvent.setup();
  render(<Draft />);
  const title = screen.getByRole("textbox", { name: "Title" });
  const city = screen.getByRole("textbox", { name: "City" });

  await user.tab();
  expect(title).toHaveFocus();
  expect(title).toHaveAttribute("aria-invalid", "true");
  expect(title).toHaveAccessibleDescription("Up to 80 characters Already taken");
  expect(city).toHaveAttribute("aria-invalid", "true");
  expect(city).toHaveAccessibleDescription("Choose a city");
  await user.keyboard("{End}B");
  expect(title).toHaveValue("AB");
  expect(title).toHaveAccessibleDescription("Up to 80 characters");
  expect(title).not.toHaveAttribute("aria-invalid", "true");
  await user.tab();
  expect(city).toHaveFocus();
  expect(city).toHaveAttribute("aria-invalid", "true");
  expect(city).toHaveAccessibleDescription("Choose a city");
});
```

Replacing targeted cleanup with `setErrors({})` should fail the city checks. Removing `aria-invalid` entirely should fail the initial title check. A negative assertion after editing would miss that defect. In product tests, render the actual error owner and exercise the real failure path. This example starts with errors already present and makes no claim about response decoding.

## Tell a late response from a current one

1. Hold the response at a controlled point on the real boundary. Release A only after observing request start. For a controlled `open`, render closing and reopening separately. Exercise pending Escape behavior as a separate user action.
2. Enter different text in B. Check submission availability **before** A completes. For a cache bug, seed two distinct entries. Include a control where A finishes without switching forms.
3. Settle A with success or failure. Wait for an observable sign that the response has been processed. Otherwise a negative assertion may pass early. Type another character in B without clicking again. Check text, focus, absence of an unrelated message, and the original record. Check that a genuine error appears in the active form.
4. If attempts may overlap, start another and vary completion order. Distinguish two synchronous submissions, two physical clicks, and a retry after failure. They exercise different guarantees.

Use independent expected values and fresh caches across tests. Control time for timers. After leaving, verify that canceled work has no effect and required background work, such as a [pending autosave](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.test.ts#L389-L414), still completes. Explicitly exercise repeated setup when the lifecycle matters. Avoid replacing the hook under test with a stub that guarantees the expected result.

If the absence of an error matters, verify that a real error **is visible**. If focus matters, check the target and the next action. If compatibility matters, exercise an existing caller. A useful test can pass on two correct implementations while still catching a concrete failure.

[Testing Library on interaction](https://testing-library.com/docs/user-event/intro/) · [Gutenberg's test for both focus targets](https://github.com/WordPress/gutenberg/blob/58a6666f3b46eb129d99aa1ab2008564a23dd03b/test/e2e/specs/admin/guidelines.spec.js#L536-L618)
