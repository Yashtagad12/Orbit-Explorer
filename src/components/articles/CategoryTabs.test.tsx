import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import CategoryTabs from "./CategoryTabs";

describe("CategoryTabs Component", () => {
  it("renders all category tabs", () => {
    const handleCategoryChange = vi.fn();

    render(
      <CategoryTabs
        category="all"
        onCategoryChange={handleCategoryChange}
      />
    );

    expect(
      screen.getByRole("button", { name: /all/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /articles/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /blogs/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /reports/i })
    ).toBeInTheDocument();
  });

  it("calls the category change function when a tab is clicked", async () => {
    const user = userEvent.setup();

    const handleCategoryChange = vi.fn();

    render(
      <CategoryTabs
        category="all"
        onCategoryChange={handleCategoryChange}
      />
    );

    await user.click(
      screen.getByRole("button", { name: /reports/i })
    );

    expect(handleCategoryChange).toHaveBeenCalledWith(
      "reports"
    );
  });

  it("marks the selected category as active", () => {
    render(
      <CategoryTabs
        category="blogs"
        onCategoryChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: /blogs/i })
    ).toHaveAttribute("aria-pressed", "true");
  });
});