import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { MobileMenu } from "@/components/MobileMenu";

vi.mock("next/navigation", () => ({ usePathname: () => "/en/products/plate-vista" }));

// jsdom has the dialog element but not its methods
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

describe("MobileMenu", () => {
  it("offers this page and section in the other languages, and closes when one is picked", async () => {
    const user = userEvent.setup();
    render(
      <MobileMenu
        copy={{ title: "Menu", close: "Close" }}
        navigationLabel="Main"
        items={[{ href: "/en#services", label: "Services" }]}
        languageLabel="Language"
        language="en"
        languages={["de", "en"]}
      />,
    );
    window.history.pushState(null, "", "/en/products/plate-vista#how-it-works");

    await user.click(screen.getByRole("button", { name: "Menu" }));

    const menu = screen.getByRole("dialog", { name: "Menu" });
    const list = within(menu).getByRole("navigation", { name: "Language" });
    expect(within(list).getByRole("link", { current: true })).toHaveTextContent("English");
    const german = within(list).getByRole("link", { name: "Deutsch" });
    expect(german).toHaveAttribute("href", "/products/plate-vista#how-it-works");

    // jsdom can't load another page; following the link is the browser's work
    german.addEventListener("click", (event) => event.preventDefault());
    await user.click(german);
    expect(menu).not.toHaveAttribute("open");
  });
});
