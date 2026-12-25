import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useTrackProgress } from "@/hooks/useTrackProgress";

const toTenth = (progress: number) => Math.floor(progress * 10);

function makeTrack(trackHeight: number, stageHeight: number) {
  const track = document.createElement("div");
  const stage = track.appendChild(document.createElement("div"));
  Object.defineProperty(track, "offsetHeight", { value: trackHeight });
  Object.defineProperty(stage, "clientHeight", { value: stageHeight });
  // the track starts 1000px down the page
  track.getBoundingClientRect = () => new DOMRect(0, 1000 - window.scrollY, 0, trackHeight);
  return { current: track };
}

function scrollTo(y: number) {
  act(() => {
    vi.stubGlobal("scrollY", y);
    window.dispatchEvent(new Event("scroll"));
  });
}

describe("useTrackProgress", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("follows the scroll through the track and stops at its ends", () => {
    const track = makeTrack(2000, 1000);
    const { result } = renderHook(() => useTrackProgress(track, toTenth));

    expect(result.current).toBe(0);
    scrollTo(1550);
    expect(result.current).toBe(5);
    scrollTo(5000);
    expect(result.current).toBe(10);
  });

  it("is off when the stage has no room to stick", () => {
    const track = makeTrack(1000, 1000);
    const { result } = renderHook(() => useTrackProgress(track, toTenth));

    expect(result.current).toBeNull();
  });
});
