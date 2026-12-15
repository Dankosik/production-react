# What happens to the other field?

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

[Decision guide](verification.md)
