import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EnquiryForm } from "@/components/EnquiryForm";
import { de } from "@/content/copy/de";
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

describe("EnquiryForm in German", () => {
  const german = de.home.contact.form;
  const submit = { name: "Anfrage senden" };

  it("shows every missing field in German and focuses the first one", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm copy={german} />);

    await user.click(screen.getByRole("button", submit));

    expect(screen.getByLabelText("Ihr Name")).toHaveFocus();
    expect(screen.getByLabelText("Ihr Name")).toHaveAccessibleDescription(/geben Sie Ihren Namen an/);
    expect(screen.getByLabelText("E-Mail")).toHaveAccessibleDescription(/geben Sie Ihre E-Mail-Adresse an/);
    expect(screen.getByLabelText("Was möchten Sie in Ihrem Unternehmen verbessern?")).toHaveAccessibleDescription(
      /beschreiben Sie/,
    );
    expect(window.location.href).toBe("");
  });

  it("moves focus to the incomplete email address when only that is wrong", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm copy={german} />);

    await user.type(screen.getByLabelText("Ihr Name"), "Jörg Müller");
    await user.type(screen.getByLabelText("E-Mail"), "joerg@example");
    await user.click(screen.getByRole("button", submit));

    expect(screen.getByLabelText("E-Mail")).toHaveFocus();
    expect(screen.getByLabelText("E-Mail")).toHaveAccessibleDescription(/unvollständig/);
  });

  it.each([
    ["#website-quote", "Website oder Landingpage", "Individuelle Software"],
    ["#software-project", "Individuelle Software", "Website oder Landingpage"],
  ])("ticks the matching need when opened from %s", (hash, ticked, unticked) => {
    Object.defineProperty(window, "location", { configurable: true, value: { href: "", hash } });
    render(<EnquiryForm copy={german} />);

    expect(screen.getByLabelText(ticked)).toBeChecked();
    expect(screen.getByLabelText(unticked)).not.toBeChecked();
  });

  it("opens an email written in German, umlauts included", async () => {
    mockSite.contactEmail = "hello@ropely.test";
    const user = userEvent.setup();
    render(<EnquiryForm copy={german} />);

    await user.type(screen.getByLabelText("Ihr Name"), "Jörg Müller");
    await user.type(screen.getByLabelText("E-Mail"), "joerg@example.com");
    await user.type(screen.getByLabelText(/Unternehmen \(optional\)/), "Bäckerei Müller");
    await user.click(screen.getByLabelText("Onlineshop"));
    await user.type(
      screen.getByLabelText("Was möchten Sie in Ihrem Unternehmen verbessern?"),
      "Bestellungen gehen im Trubel unter.",
    );
    await user.click(screen.getByRole("button", submit));

    const url = new URL(window.location.href);
    expect(url.searchParams.get("subject")).toBe("Projektanfrage von Jörg Müller, Bäckerei Müller");
    expect(url.searchParams.get("body")).toBe(
      [
        "Name: Jörg Müller",
        "E-Mail: joerg@example.com",
        "Unternehmen: Bäckerei Müller",
        "Interesse an: Onlineshop",
        "",
        "Bestellungen gehen im Trubel unter.",
      ].join("\n"),
    );
    expect(screen.getByRole("status")).toHaveTextContent(/E-Mail-Programm sollte sich jetzt/);
  });
});
