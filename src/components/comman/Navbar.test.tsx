import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Navbar from "./Navbar";

describe("Navbar Component", () => {
  it("renders the saved article count", () => {
    render(<Navbar savedCount={3} />);

    expect(screen.getByText("3")).toHaveClass("saved-nav-count");
  });
});
