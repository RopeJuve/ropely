import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const address = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => address.pathname }));

function visit(pathname: string, section = "") {
  address.pathname = pathname;
  window.history.replaceState(null, "", `${pathname}${section}`);
}

beforeEach(() => visit("/"));

describe("LanguageSwitcher", () => {
  it("opens by keyboard on the published languages, each a link in its own language", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher label="Language" language="en" languages={["en", "sr"]} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    await user.tab();
    expect(screen.getByRole("button", { name: "Language EN" })).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    const links = screen.getAllByRole("link");
    expect(links.map((link) => [link.textContent, link.lang, link.getAttribute("hreflang")])).toEqual([
      ["English", "en", "en"],
      ["Srpski", "sr-Latn", "sr-Latn"],
    ]);
    await user.tab();
    expect(links[0]).toHaveFocus();
  });

  it("marks the current language, and only that one", () => {
    render(<LanguageSwitcher label="Language" language="mk" languages={["de", "en", "mk", "sr"]} />);

    expect(screen.getAllByRole("link", { hidden: true, current: true }).map((link) => link.lang)).toEqual(["mk"]);
  });

  it("keeps the page and the section the address names when it is opened", async () => {
    const user = userEvent.setup();
    visit("/en/products/plate-vista");
    render(<LanguageSwitcher label="Language" language="en" languages={["de", "en", "mk"]} />);
    // Next.js follows a link to a section without a hashchange event
    window.history.pushState(null, "", "/en/products/plate-vista#how-it-works");

    await user.click(screen.getByRole("button"));

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/products/plate-vista#how-it-works",
      "/en/products/plate-vista#how-it-works",
      "/mk/products/plate-vista#how-it-works",
    ]);
  });

  it("follows the section when the visitor goes back while it is open", async () => {
    const user = userEvent.setup();
    visit("/", "#pricing");
    render(<LanguageSwitcher label="Language" language="de" languages={["de", "en"]} />);
    await user.click(screen.getByRole("button"));

    visit("/", "#contact");
    fireEvent.popState(window);

    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en#contact");
  });

  it("closes on Escape and returns focus to its button", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher label="Language" language="de" languages={["de", "en"]} />);
    await user.click(screen.getByRole("button"));
    await user.tab();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { expanded: false })).toHaveFocus();
  });

  it("closes when focus or a click goes elsewhere, and leaves focus there", async () => {
    const user = userEvent.setup();
    render(
      <>
        <LanguageSwitcher label="Language" language="de" languages={["de", "en"]} />
        <button type="button">After</button>
        <p>Text</p>
      </>,
    );
    const button = screen.getByRole("button", { name: "Language DE" });

    await user.click(button);
    await user.tab();
    await user.tab();
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.tab();
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByText("Text"));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("closes once a language is picked, so it isn't open when the visitor comes back", async () => {
    const user = userEvent.setup();
    visit("/", "#contact");
    render(<LanguageSwitcher label="Language" language="de" languages={["de", "en"]} />);
    await user.click(screen.getByRole("button"));

    await user.click(screen.getByRole("link", { name: "Deutsch" }));

    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
  });
});
