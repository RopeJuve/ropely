import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EnquiryForm } from "@/components/EnquiryForm";
import { en } from "@/content/copy/en";

// a mutable stand-in for the read-only site config, so each test can choose whether an inbox is set
const mockSite = vi.hoisted(() => ({ contactEmail: "" }));
vi.mock("@/lib/site", () => ({ site: mockSite }));

const copy = en.home.contact.form;

const originalLocation = window.location;

beforeEach(() => {
  mockSite.contactEmail = "";
  Object.defineProperty(window, "location", { configurable: true, value: { href: "", hash: "" } });
});

afterEach(() => {
  Object.defineProperty(window, "location", { configurable: true, value: originalLocation });
});

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Your name"), "Ana Weber");
  await user.type(screen.getByLabelText("Email"), "ana@example.com");
  await user.type(screen.getByLabelText(/Company/), "Café Weber");
  await user.click(screen.getByLabelText("Online shop"));
  await user.type(
    screen.getByLabelText("What slows your business down?"),
    "We take orders by phone and lose track of them.",
  );
}

describe("EnquiryForm", () => {
  it("shows every missing field and focuses the first one", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm copy={copy} />);

    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByText(/add your name/i)).toBeInTheDocument();
    expect(screen.getByText(/add your email address/i)).toBeInTheDocument();
    expect(screen.getByText(/tell us a little about your project/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(screen.getByLabelText("Your name")).toHaveAttribute("aria-invalid", "true");
    expect(window.location.href).toBe("");
  });

  it("explains an incomplete email address", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm copy={copy} />);

    await user.type(screen.getByLabelText("Email"), "ana@example");
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByText(/looks incomplete/i)).toBeInTheDocument();
  });

  it("says the inbox isn't connected when no contact email is configured", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm copy={copy} />);

    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/isn't connected yet/i);
    expect(window.location.href).toBe("");
  });

  it("opens a pre-filled email to the studio", async () => {
    mockSite.contactEmail = "hello@ropely.test";
    const user = userEvent.setup();
    render(<EnquiryForm copy={copy} />);

    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    const url = new URL(window.location.href);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("hello@ropely.test");
    expect(url.searchParams.get("subject")).toBe("Project enquiry from Ana Weber, Café Weber");
    expect(url.searchParams.get("body")).toContain("Looking for: Online shop");
    expect(url.searchParams.get("body")).toContain("We take orders by phone");
    expect(screen.getByRole("status")).toHaveTextContent(/email app should now open/i);
  });

  it("ticks the website need and asks about the site when opened from a website quote link", () => {
    Object.defineProperty(window, "location", { configurable: true, value: { href: "", hash: "#website-quote" } });
    render(<EnquiryForm copy={copy} />);

    expect(screen.getByLabelText("Website or landing page")).toBeChecked();
    expect(screen.getByLabelText("Custom software")).not.toBeChecked();
    expect(screen.getByLabelText("Tell us about your business and the site you need.")).toBeInTheDocument();
  });

  it("ticks the matching need whatever its label says", () => {
    Object.defineProperty(window, "location", { configurable: true, value: { href: "", hash: "#software-project" } });
    render(<EnquiryForm copy={{ ...copy, needs: { ...copy.needs, software: "Individuelle Software" } }} />);

    expect(screen.getByLabelText("Individuelle Software")).toBeChecked();
    expect(screen.getByLabelText("Website or landing page")).not.toBeChecked();
  });
});
