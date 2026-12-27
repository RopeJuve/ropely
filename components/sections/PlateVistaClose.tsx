import Link from "next/link";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { SiteCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import { navigationHrefs } from "@/content/navigation";
import { addressIn } from "@/lib/address";

type PlateVistaCloseProps = { copy: SiteCopy["plateVista"]["close"]; language: SiteLanguage };

/* The close: one action, on the same charcoal band as the home page's contact section */
export function PlateVistaClose({ copy, language }: PlateVistaCloseProps) {
  return (
    <section className="dark seam bg-charcoal pb-section text-off-white seam-right" aria-labelledby="close-title">
      <div className="container-page lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <h2
          id="close-title"
          className="max-w-[14ch] join-in text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.03em] lg:col-span-7"
        >
          {copy.title}
        </h2>
        <div className="mt-6 join-in join-from-below lg:col-start-8 lg:col-end-[-1] lg:mt-0">
          <p className="max-w-[40ch] text-lg/[1.55] text-mist">{copy.intro}</p>
          <Link href={addressIn(language, navigationHrefs.contact)} className="mt-8 btn">
            {copy.action}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
