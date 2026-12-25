import { useSyncExternalStore, type RefObject } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}
const onServer = () => null;

/** the page's scroll positions where a track's sticky child starts and stops sticking; null when it never sticks */
export function trackRange(track: HTMLElement | null): { from: number; to: number } | null {
  const stage = track?.firstElementChild;
  if (!track || !stage) return null;
  const length = track.offsetHeight - stage.clientHeight;
  if (length <= 1) return null;
  const from = track.getBoundingClientRect().top + window.scrollY;
  return { from, to: from + length };
}

/**
 * Follows a tall track whose first child sticks to the screen. `toStep` turns the progress (0 to 1) into a whole
 * step, so the component renders only when the step changes. Returns null when the track isn't active: on small
 * screens, with reduced motion and on the server.
 */
export function useTrackProgress(track: RefObject<HTMLElement | null>, toStep: (progress: number) => number) {
  const read = () => {
    const range = trackRange(track.current);
    if (!range) return null;
    const progress = (window.scrollY - range.from) / (range.to - range.from);
    return toStep(Math.min(1, Math.max(0, progress)));
  };
  return useSyncExternalStore(subscribe, read, onServer);
}
