/**
 * The motion of the landing page's pointer (DESIGN.md, "Pointer"): an orbit that shows how far the page is read while
 * it scrolls, and a note over anything that can be clicked. The arrow itself is a CSS cursor. Units are CSS pixels.
 */

export type ClickAction = "go" | "open" | "close";

export type PointerGoal = {
  x: number;
  y: number;
  /** how far down the page the visitor is, 0 to 1 */
  read: number;
  orbiting: boolean;
  noting: boolean;
  pressed: boolean;
};

const springs = { x: [0.3, 0.58], y: [0.3, 0.58], radius: [0.2, 0.66], bead: [0.22, 0.64] } as const;
const eases = { orbit: 0.18, note: 0.24, read: 0.16 } as const;

type Spring = keyof typeof springs;
type Ease = keyof typeof eases;
export type PointerMotion = Record<Spring | Ease, number> & { speed: Record<Spring, number> };

const springNames = ["x", "y", "radius", "bead"] as const satisfies readonly Spring[];
const easeNames = ["orbit", "note", "read"] as const satisfies readonly Ease[];

/** what a click on a link, button, question or choice does */
export function clickAction(target: Element): ClickAction {
  if (target.matches("summary")) return target.closest("details")?.open ? "close" : "open";
  if (target.matches("label")) return target.querySelector(":checked") ? "close" : "open";
  const expanded = target.getAttribute("aria-expanded");
  if (expanded) return expanded === "true" ? "close" : "open";
  return "go";
}

/** how far down the page the visitor is, 0 to 1 */
export function pageProgress(scrolled: number, room: number): number {
  return room <= 0 ? 0 : Math.min(1, Math.max(0, scrolled / room));
}

/** the orbit stays for this long after the last scroll */
export const orbitLinger = 900;

/** The latest action wins: links that pass under a still pointer don't swap the orbit for the note. */
export function showsOrbit(times: { now: number; scrolled: number; moved: number }, overTarget: boolean): boolean {
  return times.now - times.scrolled < orbitLinger && !(overTarget && times.moved > times.scrolled);
}

/** where everything ends up once the goal stops changing; reduced motion goes straight there */
export function settledPointer(goal: PointerGoal): PointerMotion {
  const { orbiting, noting, pressed, read } = goal;
  return {
    // the orbit is centred on the arrow's body, not on its tip
    x: goal.x + 8,
    y: goal.y + 10,
    radius: orbiting ? 21 : 14,
    bead: noting ? (pressed ? 11 : 13) : orbiting ? 3.5 : 0,
    orbit: orbiting ? 1 : 0,
    note: noting ? 1 : 0,
    read,
    speed: { x: 0, y: 0, radius: 0, bead: 0 },
  };
}

/** the motion one sixtieth of a second later */
export function stepPointer(motion: PointerMotion, goal: PointerGoal): PointerMotion {
  const end = settledPointer(goal);
  const next = { ...motion, speed: { ...motion.speed } };
  for (const name of springNames) {
    const [stiffness, damping] = springs[name];
    next.speed[name] = (motion.speed[name] + (end[name] - motion[name]) * stiffness) * damping;
    next[name] += next.speed[name];
  }
  for (const name of easeNames) next[name] += (end[name] - motion[name]) * eases[name];
  return next;
}

export function isSettled(motion: PointerMotion, goal: PointerGoal): boolean {
  const end = settledPointer(goal);
  return (
    springNames.every((name) => Math.abs(end[name] - motion[name]) + Math.abs(motion.speed[name]) < 0.05) &&
    easeNames.every((name) => Math.abs(end[name] - motion[name]) < 0.002)
  );
}

/** the bead rides on the orbit; as the note appears it moves to the arrow's tail */
export function beadPosition({ x, y, radius, read, note }: PointerMotion): { x: number; y: number } {
  const angle = (read - 0.25) * 2 * Math.PI;
  const onOrbit = { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  return { x: x + onOrbit.x + (19 - onOrbit.x) * note, y: y + onOrbit.y + (19 - onOrbit.y) * note };
}
