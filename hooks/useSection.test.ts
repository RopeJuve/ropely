import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { useSection } from "@/hooks/useSection";

describe("useSection", () => {
  beforeEach(() => window.history.replaceState(null, "", "/en"));

  it("names no section until it is asked to read the address", () => {
    window.history.replaceState(null, "", "/en#contact");
    const { result } = renderHook(() => useSection());

    expect(result.current.section).toBe("");
    act(() => result.current.readSection());
    expect(result.current.section).toBe("#contact");
  });

  it("follows the visitor back and forward", () => {
    const { result } = renderHook(() => useSection());

    window.history.replaceState(null, "", "/en#pricing");
    act(() => void window.dispatchEvent(new PopStateEvent("popstate")));
    expect(result.current.section).toBe("#pricing");

    window.history.replaceState(null, "", "/en");
    act(() => void window.dispatchEvent(new PopStateEvent("popstate")));
    expect(result.current.section).toBe("");
  });

  it("stops following once it is gone", () => {
    const { result, unmount } = renderHook(() => useSection());
    unmount();

    window.history.replaceState(null, "", "/en#pricing");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(result.current.section).toBe("");
  });
});
