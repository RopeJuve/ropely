import { describe, expect, it } from "vitest";

import { stepsRemoved } from "@/lib/workflowProgress";

describe("stepsRemoved", () => {
  it("holds the manual workflow at the start and the finished one at the end", () => {
    expect(stepsRemoved(0, 6)).toBe(0);
    expect(stepsRemoved(0.08, 6)).toBe(0);
    expect(stepsRemoved(0.8, 6)).toBe(6);
    expect(stepsRemoved(1, 6)).toBe(6);
  });

  it("removes one step at a time", () => {
    const seen = new Set(Array.from({ length: 101 }, (_, i) => stepsRemoved(i / 100, 6)));
    expect([...seen]).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });
});
