"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cx } from "@/lib/cx";
import { nextHeaderState, type HeaderState } from "@/lib/headerState";

const frame: Record<HeaderState, string> = {
  top: "absolute",
  parked: "fixed -translate-y-full",
  shown:
    "fixed border-b border-rule-light bg-off-white transition-transform duration-300 motion-reduce:transition-none",
  hidden:
    "fixed -translate-y-full border-b border-rule-light bg-off-white transition-transform duration-300 motion-reduce:transition-none",
};

/** keeps the header in place over the page's opening, and brings it back whenever the visitor scrolls up */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HeaderState>("top");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = 0;
    const handleScroll = () => {
      const now = window.scrollY;
      const from = last;
      last = now;
      setState((current) => nextHeaderState(current, from, now, headerRef.current?.offsetHeight ?? 0));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cx(
        "inset-x-0 top-0 z-20 focus-within:translate-y-0",
        state !== "top" && "focus-within:bg-off-white",
        frame[state],
      )}
    >
      {children}
    </header>
  );
}
