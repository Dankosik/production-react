# Which mistake would this test catch?

Use the smallest boundary that exposes the consequence. Parsing may need only a function. Tab order, reset and labels need a DOM. Observe requests for POST count and bodies. Server effects need server evidence. Preserve required test layers.

## What happens to the other field?

Save [TextField](recovery-focus.md) as `recovery-focus.tsx` beside this test. Use Vitest with a DOM environment, React JSX, Testing Library and jest-dom.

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

`setErrors({})` should fail the city checks. Removing `aria-invalid` entirely should fail the initial title check. A negative assertion after editing misses that defect. This fixture starts with errors present. Exercise the real owner and response path in product tests.

## Has the old response actually been processed?

1. Observe request A starting and hold its response. For controlled reopening, render closed and open separately. Test Escape during submission separately.
2. Type different text in B. Check submission availability before A settles. Seed distinct cache entries when their ownership matters.
3. Release A with success or failure. Wait for evidence of processing before asserting absence. Type another character without clicking. Check text, focus, messages and the original record. Repeat without switching to prove current errors still appear.
4. Vary completion order when attempts can overlap. Synchronous reentry, double-click and retry after failure exercise different promises.

Use independent expectations, fresh caches and controlled clocks. Exercise repeated setup when relevant. After leaving, canceled work should have no effect and required work such as a [pending autosave](https://github.com/grafana/grafana/blob/9d88b7693d58efd43d8ed3b55e99d8121e0c12a4/public/app/features/notebook/scene/NotebookAutosave.test.ts#L389-L414) should complete. Keep the behavior under test real. For compatibility, exercise an existing caller.

[Testing Library](https://testing-library.com/docs/user-event/intro/) · [Gutenberg focus tests](https://github.com/WordPress/gutenberg/blob/58a6666f3b46eb129d99aa1ab2008564a23dd03b/test/e2e/specs/admin/guidelines.spec.js#L536-L618)
