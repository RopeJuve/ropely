/** the scroll keeps the first and last state on screen for a moment, so both can be read */
const start = 0.08;
const end = 0.78;

/** how many of `total` manual steps are gone once the visitor has scrolled `progress` (0 to 1) of the demo */
export function stepsRemoved(progress: number, total: number): number {
  const share = (progress - start) / (end - start);
  return Math.min(total, Math.max(0, Math.floor(share * total)));
}
