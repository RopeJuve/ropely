import type { ReactNode } from "react";

/** the first link on every page: it shows when focused and jumps past the header to `<main id="main">` */
export function SkipLink({ children }: { children: ReactNode }) {
  return (
    <a
      className="absolute -top-25 left-[var(--gutter)] z-100 rounded-sm bg-charcoal px-4 py-3 font-semibold text-off-white focus:top-3"
      href="#main"
    >
      {children}
    </a>
  );
}
