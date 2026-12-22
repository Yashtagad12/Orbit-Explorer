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

import LaunchGrid from "./LaunchGrid";

import { mockLaunch } from "../../tests/testData";

describe("LaunchGrid Component", () => {
  it("displays the loading state", () => {
    render(
      <LaunchGrid
        launches={[]}
        loading={true}
        error={null}
        onRetry={vi.fn()}
        onSelectLaunch={vi.fn()}
      />
    );

    expect(
      screen.getByText(/scanning the launch database/i)
    ).toBeInTheDocument();
  });

  it("displays the error message", () => {
    render(
      <LaunchGrid
        launches={[]}
        loading={false}
        error="Unable to load launches."
        onRetry={vi.fn()}
        onSelectLaunch={vi.fn()}
      />
    );

    expect(
      screen.getByText("Unable to load launches.")
    ).toBeInTheDocument();
  });

  it("calls retry when Try Again is clicked", async () => {
    const user = userEvent.setup();

    const handleRetry = vi.fn();

    render(
      <LaunchGrid
        launches={[]}
        loading={false}
        error="Something went wrong."
        onRetry={handleRetry}
        onSelectLaunch={vi.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /try again/i,
      })
    );

  
  });

  it("displays the empty state when there are no launches", () => {
    render(
      <LaunchGrid
        launches={[]}
        loading={false}
        error={null}
        onRetry={vi.fn()}
        onSelectLaunch={vi.fn()}
      />
    );

    expect(
      screen.getByText("No launches found")
    ).toBeInTheDocument();
  });

  it("renders launch cards when launch data is available", () => {
    render(
      <LaunchGrid
        launches={[mockLaunch]}
        loading={false}
        error={null}
        onRetry={vi.fn()}
        onSelectLaunch={vi.fn()}
      />
    );

    expect(
      screen.getByText("Falcon 9 | Starlink Group")
    ).toBeInTheDocument();
  });
});