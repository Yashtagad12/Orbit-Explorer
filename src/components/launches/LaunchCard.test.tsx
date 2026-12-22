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

import LaunchCard from "./LaunchCard";

import { mockLaunch } from "../../tests/testData";

describe("LaunchCard Component", () => {
  it("renders the launch name", () => {
    render(
      <LaunchCard
        launch={mockLaunch}
        onSelect={vi.fn()}
      />
    );

    expect(
      screen.getByText("Falcon 9 | Starlink Group")
    ).toBeInTheDocument();
  });

  it("displays the launch provider", () => {
    render(
      <LaunchCard
        launch={mockLaunch}
        onSelect={vi.fn()}
      />
    );

    expect(
      screen.getByText("SpaceX")
    ).toBeInTheDocument();
  });

  it("displays the rocket configuration", () => {
    render(
      <LaunchCard
        launch={mockLaunch}
        onSelect={vi.fn()}
      />
    );

    expect(
      screen.getByText("Falcon 9 Block 5")
    ).toBeInTheDocument();
  });

  it("displays the launch status", () => {
    render(
      <LaunchCard
        launch={mockLaunch}
        onSelect={vi.fn()}
      />
    );

    expect(
      screen.getByText("Go")
    ).toBeInTheDocument();
  });

  it("calls onSelect when Explore Mission is clicked", async () => {
    const user = userEvent.setup();

    const handleSelect = vi.fn();

    render(
      <LaunchCard
        launch={mockLaunch}
        onSelect={handleSelect}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /explore mission/i,
      })
    );

    expect(handleSelect).toHaveBeenCalledWith(mockLaunch);
  });
});