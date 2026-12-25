/**
 * Where the site header is:
 * "top": in its place above the page's opening
 * "parked": scrolled past; waiting off screen, without a transition
 * "shown": brought back, because the visitor scrolled up
 * "hidden": sent away again, because the visitor scrolled down
 */
export type HeaderState = "top" | "parked" | "shown" | "hidden";

/** ignores the few pixels a finger or trackpad drifts */
const drift = 6;

/** the header's next state after a scroll from `from` to `to`; the header is `height` tall */
export function nextHeaderState(state: HeaderState, from: number, to: number, height: number): HeaderState {
  if (to <= 0) return "top";
  if (state === "top") return to > height ? "parked" : "top";
  if (to < from - drift) return "shown";
  if (to > from + drift) return state === "shown" ? "hidden" : state;
  return state;
}
