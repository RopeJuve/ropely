"use client";

import { useEffect, useRef } from "react";

import {
  beadPosition,
  clickAction,
  isSettled,
  orbitLinger,
  pageProgress,
  settledPointer,
  showsOrbit,
  stepPointer,
  type ClickAction,
  type PointerGoal,
} from "@/lib/pointer";

const targets = "a[href], button:not(:disabled), summary, label:has(input[type=checkbox])";
const textFields = "input:not([type=checkbox]), textarea, select";
const signs: Record<ClickAction, string> = {
  go: "M-5 0H5M1 -4L5 0L1 4",
  open: "M-4.5 0H4.5M0 -4.5V4.5",
  close: "M-4.5 0H4.5",
};
const frameTime = 1000 / 60;

function setAttributes(element: Element | null, attributes: Record<string, string | number>) {
  for (const [name, value] of Object.entries(attributes)) element?.setAttribute(name, String(value));
}

/**
 * What accompanies the arrow (the `pointer-arrow` utility) on the landing page: the orbit while the page scrolls and
 * the note over anything clickable. Mouse only, and decorative: nothing depends on it. It draws outside React,
 * because it changes on every frame, and stops as soon as nothing moves.
 */
export function PagePointer() {
  const layerRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGCircleElement>(null);
  const readRef = useRef<SVGCircleElement>(null);
  const beadRef = useRef<SVGCircleElement>(null);
  const signRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    const position = { x: 0, y: 0 };
    const times = { scrolled: -Infinity, moved: -Infinity };
    let target: Element | null = null;
    let seen = false;
    let pressed = false;
    let selecting = false;
    let motion = settledPointer({ ...position, read: 0, orbiting: false, noting: false, pressed });
    let frame = 0;
    let drawnAt = 0;
    let lingering: ReturnType<typeof setTimeout> | undefined;

    const readGoal = (): PointerGoal => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const orbiting = !reducedMotion.matches && showsOrbit({ ...times, now: performance.now() }, target !== null);
      const read = pageProgress(window.scrollY, room);
      return { ...position, read, orbiting, noting: target !== null && !orbiting, pressed };
    };

    const draw = () => {
      const { x, y, radius, bead, orbit, note, read } = motion;
      const length = 2 * Math.PI * radius;
      const centre = beadPosition(motion);
      setAttributes(trackRef.current, { cx: x, cy: y, r: radius, opacity: 0.35 * orbit });
      setAttributes(readRef.current, {
        cx: x,
        cy: y,
        r: radius,
        opacity: read > 0.004 ? orbit : 0,
        transform: `rotate(-90 ${x} ${y})`,
        "stroke-dasharray": `${read * length} ${length}`,
      });
      setAttributes(beadRef.current, { cx: centre.x, cy: centre.y, r: Math.max(0, bead) });
      setAttributes(signRef.current, {
        opacity: note,
        transform: `translate(${centre.x} ${centre.y}) scale(${Math.max(0, bead / 13)})`,
      });
      if (target) setAttributes(signRef.current, { d: signs[clickAction(target)] });
    };

    const handleFrame = (now: number) => {
      frame = 0;
      const goal = readGoal();
      if (reducedMotion.matches) {
        motion = settledPointer(goal);
        draw();
        return;
      }
      // whole sixtieths of a second, so a faster screen doesn't speed the motion up
      const steps = Math.min(4, Math.round((now - drawnAt) / frameTime));
      if (steps > 0) {
        drawnAt = now;
        for (let step = 0; step < steps; step += 1) motion = stepPointer(motion, goal);
        if (isSettled(motion, goal)) motion = settledPointer(goal);
        draw();
      }
      if (!isSettled(motion, goal)) frame = requestAnimationFrame(handleFrame);
    };
    const wake = () => {
      if (frame) return;
      drawnAt = performance.now() - frameTime;
      frame = requestAnimationFrame(handleFrame);
    };

    const hide = () => {
      seen = false;
      layerRef.current?.setAttribute("data-shown", "false");
    };
    /** finds what is under the pointer now; the page may have moved instead of the mouse */
    const look = () => {
      if (!seen) return;
      const under = document.elementFromPoint(position.x, position.y);
      const typing = Boolean(under?.closest(textFields));
      target = typing ? null : (under?.closest(targets) ?? null);
      setAttributes(layerRef.current, {
        "data-shown": String(Boolean(under) && !typing && !selecting),
        "data-ground": under?.closest(".dark") ? "dark" : "light",
      });
      wake();
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      position.x = event.clientX;
      position.y = event.clientY;
      times.moved = performance.now();
      if (!seen) {
        seen = true;
        motion = settledPointer({ ...readGoal(), orbiting: false, noting: false });
      }
      look();
    };
    const handlePress = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      pressed = target !== null;
      selecting = !pressed;
      look();
    };
    const handleRelease = () => {
      pressed = false;
      selecting = false;
      look();
    };
    const handleScroll = () => {
      if (!seen) return;
      times.scrolled = performance.now();
      clearTimeout(lingering);
      lingering = setTimeout(wake, orbitLinger + frameTime);
      look();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Tab") hide();
    };

    window.addEventListener("pointermove", handleMove, options);
    window.addEventListener("pointerdown", handlePress, options);
    window.addEventListener("pointerup", handleRelease, options);
    // a dragged link ends here instead of in pointerup
    window.addEventListener("pointercancel", handleRelease, options);
    // a click may open or select what is under the pointer
    window.addEventListener("click", wake, options);
    window.addEventListener("scroll", handleScroll, options);
    window.addEventListener("keydown", handleKey, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      clearTimeout(lingering);
    };
  }, []);

  return (
    <svg
      ref={layerRef}
      aria-hidden="true"
      focusable="false"
      data-shown="false"
      data-ground="light"
      className="group/pointer pointer-events-none fixed inset-0 z-30 size-full text-charcoal opacity-0 transition-opacity data-[ground=dark]:text-lavender data-[shown=true]:opacity-100 motion-reduce:transition-none print:hidden"
    >
      <circle ref={trackRef} opacity="0" fill="none" stroke="currentColor" />
      <circle ref={readRef} opacity="0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle ref={beadRef} fill="currentColor" />
      <path
        ref={signRef}
        opacity="0"
        fill="none"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-off-white group-data-[ground=dark]/pointer:stroke-charcoal"
      />
    </svg>
  );
}
