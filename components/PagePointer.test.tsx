import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PagePointer } from "@/components/PagePointer";

// jsdom has no layout: the test says what is under the pointer
let under: Element | null = null;

function moveOver(selector: string, pointerType = "mouse") {
  under = document.querySelector(selector);
  fireEvent(window, Object.assign(new MouseEvent("pointermove", { clientX: 50, clientY: 50 }), { pointerType }));
  act(() => void vi.advanceTimersByTime(1000));
}

function renderPage() {
  const { container } = render(
    <>
      <p>Words</p>
      <a href="#contact">Contact</a>
      <input aria-label="Name" />
      <PagePointer />
    </>,
  );
  const layer = container.querySelector("svg");
  const note = container.querySelector("path");
  return { isShown: () => layer?.dataset.shown === "true", noteOpacity: () => Number(note?.getAttribute("opacity")) };
}

describe("PagePointer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    document.elementFromPoint = () => under;
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("shows the note over a link and takes it away again", () => {
    const { noteOpacity } = renderPage();

    moveOver("p");
    expect(noteOpacity()).toBe(0);
    moveOver("a");
    expect(noteOpacity()).toBe(1);
    moveOver("p");
    expect(noteOpacity()).toBe(0);
  });

  it("steps aside over a text field, for touch and for the keyboard", () => {
    const { isShown } = renderPage();

    moveOver("a");
    expect(isShown()).toBe(true);
    moveOver("input");
    expect(isShown()).toBe(false);
    moveOver("a");
    fireEvent.keyDown(window, { key: "Tab" });
    expect(isShown()).toBe(false);
    moveOver("a");
    moveOver("a", "touch");
    expect(isShown()).toBe(false);
  });
});
