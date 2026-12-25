import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  /** the heading's id; the section points to it with aria-labelledby */
  id: string;
  title: ReactNode;
  /** the short paragraph beside the heading */
  children: ReactNode;
  /** "dark" for sections on charcoal: a lighter, wider intro that starts one column earlier */
  tone?: "light" | "dark";
};

/** a section's h2 with its intro paragraph: stacked on small screens, side by side on a 12-column grid from lg */
export function SectionHeading({ id, title, children, tone = "light" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="mb-[clamp(3rem,6vw,5rem)] grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-6">
      <h2
        id={id}
        className={cx(
          "join-in text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.1] tracking-[-0.03em] lg:col-span-7",
          dark ? "max-w-[15ch]" : "max-w-[16ch]",
        )}
      >
        {title}
      </h2>
      <p
        className={cx(
          "join-in text-lg/[1.55] join-from-below lg:col-end-[-1]",
          dark ? "max-w-[46ch] text-mist lg:col-start-8" : "max-w-[38ch] text-slate lg:col-start-9",
        )}
      >
        {children}
      </p>
    </div>
  );
}
