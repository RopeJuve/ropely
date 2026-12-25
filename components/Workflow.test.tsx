import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Workflow } from "@/components/Workflow";
import { en } from "@/content/copy/en";

const copy = en.home.software.workflow;

describe("Workflow", () => {
  it("starts on today's manual workflow", () => {
    render(<Workflow copy={copy} />);

    expect(screen.getByRole("button", { name: "Today" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("6 of 6");
    expect(screen.getAllByText("(done by hand)")).toHaveLength(6);
    expect(screen.getByRole("group", { name: /kitchen sees it/i })).toHaveTextContent("Order: paper slip");
  });

  it("switches to the built tool and back", async () => {
    const user = userEvent.setup();
    render(<Workflow copy={copy} />);

    await user.click(screen.getByRole("button", { name: "With your own tool" }));

    expect(screen.getByRole("button", { name: "With your own tool" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Today" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("status")).toHaveTextContent("0 of 4");
    expect(screen.queryByText("(done by hand)")).not.toBeInTheDocument();
    const ticket = screen.getByRole("group", { name: /kitchen sees it/i });
    expect(within(ticket).getByText(/Order 0214/)).toBeInTheDocument();
    expect(within(ticket).getByText(/Tree nuts/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Today" }));

    expect(screen.getByRole("status")).toHaveTextContent("6 of 6");
  });
});
