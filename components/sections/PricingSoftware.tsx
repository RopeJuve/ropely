import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";

/* Software has no price list: one paragraph on how it is priced, and what it can be */
export function PricingSoftware({ copy }: { copy: SiteCopy["home"]["pricing"]["software"] }) {
  return (
    <div className="grid gap-10 border-t border-charcoal pt-10 lg:grid-cols-12 lg:gap-x-6">
      <div className="lg:col-span-5">
        <h3 className="max-w-[18ch] text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em]">
          {copy.title}
        </h3>
        <p className="mt-3 font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em]">{copy.price}</p>
      </div>
      <div className="lg:col-start-7 lg:col-end-[-1]">
        <p className="max-w-[46ch] text-lg/[1.55]">{copy.intro}</p>
        <p className="mt-4 max-w-[56ch] text-slate">{copy.detail}</p>
        <ul aria-label={copy.examplesLabel} className="mt-6 grid gap-x-6 gap-y-1.5 font-semibold md:grid-cols-2">
          {copy.examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
        <a href={enquiryPaths.software.hash} className="mt-6 text-link gap-3">
          {copy.action}
          <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
