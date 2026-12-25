import { describe, expect, it } from "vitest";

import { nextHeaderState } from "@/lib/headerState";

describe("nextHeaderState", () => {
  it("stays in place until the page has scrolled past it", () => {
    expect(nextHeaderState("top", 0, 40, 80)).toBe("top");
    expect(nextHeaderState("top", 40, 120, 80)).toBe("parked");
  });

  it("comes back on the way up and leaves on the way down", () => {
    expect(nextHeaderState("parked", 900, 800, 80)).toBe("shown");
    expect(nextHeaderState("shown", 800, 900, 80)).toBe("hidden");
    expect(nextHeaderState("hidden", 900, 800, 80)).toBe("shown");
  });

  it("ignores small drifts", () => {
    expect(nextHeaderState("shown", 800, 804, 80)).toBe("shown");
    expect(nextHeaderState("parked", 800, 796, 80)).toBe("parked");
  });

  it("returns to its place at the top of the page", () => {
    expect(nextHeaderState("shown", 60, 0, 80)).toBe("top");
  });
});
