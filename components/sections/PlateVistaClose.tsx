import Link from "next/link";

import { ArrowIcon } from "@/components/ui/ArrowIcon";

/* The close: one action, on the same charcoal band as the home page's contact section */
export function PlateVistaClose() {
  return (
    <section className="dark seam bg-charcoal pb-section text-off-white seam-right" aria-labelledby="close-title">
      <div className="container-page lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <h2
          id="close-title"
          className="max-w-[14ch] join-in text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.03em] lg:col-span-7"
        >
          Want Plate Vista in your&nbsp;restaurant?
        </h2>
        <div className="mt-6 join-in join-from-below lg:col-start-8 lg:col-end-[-1] lg:mt-0">
          <p className="max-w-[40ch] text-lg/[1.55] text-mist">
            Tell us about your restaurant. We will walk you through Plate Vista and what it would take to set it up for
            your tables and menu.
          </p>
          <Link href="/#contact" className="mt-8 btn">
            Ask for a demo
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
