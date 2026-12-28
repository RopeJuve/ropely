import { describe, expect, it } from "vitest";

import {
  beadPosition,
  clickAction,
  isSettled,
  pageProgress,
  settledPointer,
  showsOrbit,
  stepPointer,
  type PointerGoal,
} from "@/lib/pointer";

const resting: PointerGoal = { x: 100, y: 200, read: 0, orbiting: false, noting: false, pressed: false };

function element(html: string, selector: string) {
  const host = document.createElement("div");
  host.innerHTML = html;
  const found = host.querySelector(selector);
  if (!found) throw new Error(`no ${selector}`);
  return found;
}

describe("clickAction", () => {
  it.each([
    ["a link", `<a href="#contact">Contact</a>`, "a", "go"],
    ["a closed question", `<details><summary>Cost?</summary></details>`, "summary", "open"],
    ["an open question", `<details open><summary>Cost?</summary></details>`, "summary", "close"],
    ["a choice", `<label><input type="checkbox">Website</label>`, "label", "open"],
    ["a selected choice", `<label><input type="checkbox" checked>Website</label>`, "label", "close"],
    ["a closed panel's button", `<button aria-expanded="false">EN</button>`, "button", "open"],
    ["an open panel's button", `<button aria-expanded="true">EN</button>`, "button", "close"],
  ])("reads %s", (_, html, selector, action) => {
    expect(clickAction(element(html, selector))).toBe(action);
  });
});

describe("pageProgress", () => {
  it("runs from 0 to 1 and never beyond", () => {
    expect(pageProgress(-20, 1000)).toBe(0);
    expect(pageProgress(250, 1000)).toBe(0.25);
    expect(pageProgress(1100, 1000)).toBe(1);
  });

  it("is 0 on a page that doesn't scroll", () => {
    expect(pageProgress(0, 0)).toBe(0);
  });
});

describe("showsOrbit", () => {
  it("shows while the page scrolls and shortly after", () => {
    expect(showsOrbit({ now: 1500, scrolled: 1000, moved: 0 }, false)).toBe(true);
    expect(showsOrbit({ now: 2000, scrolled: 1000, moved: 0 }, false)).toBe(false);
  });

  it("stays when a link passes under a still pointer, and gives way when the pointer moves onto one", () => {
    expect(showsOrbit({ now: 1500, scrolled: 1000, moved: 900 }, true)).toBe(true);
    expect(showsOrbit({ now: 1500, scrolled: 1000, moved: 1100 }, true)).toBe(false);
  });
});

describe("stepPointer", () => {
  it("comes to rest at its goal", () => {
    const goal = { ...resting, x: 400, noting: true };
    let motion = settledPointer(resting);
    let steps = 0;
    while (!isSettled(motion, goal) && steps < 200) {
      motion = stepPointer(motion, goal);
      steps += 1;
    }
    expect(steps).toBeLessThan(90);
    expect(motion.x).toBeCloseTo(408, 0);
    expect(motion.bead).toBeCloseTo(13, 0);
  });
});

describe("beadPosition", () => {
  it("rides from the top of the orbit around to the bottom", () => {
    const start = settledPointer({ ...resting, orbiting: true });
    expect(beadPosition(start).y).toBeCloseTo(210 - 21);
    const half = settledPointer({ ...resting, orbiting: true, read: 0.5 });
    expect(beadPosition(half).y).toBeCloseTo(210 + 21);
  });

  it("sits at the arrow's tail as a note, wherever the page is", () => {
    for (const read of [0, 0.3, 1])
      expect(beadPosition(settledPointer({ ...resting, noting: true, read }))).toEqual({ x: 127, y: 229 });
  });
});
