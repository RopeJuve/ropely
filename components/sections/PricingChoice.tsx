import { PackagePicker } from "@/components/PackagePicker";
import { PricingSoftware } from "@/components/sections/PricingSoftware";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Emphasised } from "@/components/ui/Emphasised";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";
import type { SiteLanguage } from "@/content/languages";
import { careTermMonths } from "@/content/pricing";
import { fill } from "@/lib/fill";
import { formatWebsitePrices } from "@/lib/price";

type PricingProps = { copy: SiteCopy["home"]["pricing"]; language: SiteLanguage };

/* A charcoal band with one question: which website? The answer fills it. */
export function PricingChoice({ copy, language }: PricingProps) {
  const { websites, software, care } = copy;
  const { title, from, build, monthly, firstYear, packages } = websites;
  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="dark seam bg-charcoal pb-section text-off-white seam-left">
        <div className="container-page">
          <SectionHeading id="pricing-title" title={copy.title} tone="dark">
            {copy.intro}
          </SectionHeading>
          <h3 className="sr-only">{websites.title}</h3>
          <PackagePicker
            websites={{ title, from, build, monthly, firstYear, packages }}
            care={{ term: care.term, afterTerm: care.afterTerm }}
            prices={formatWebsitePrices(language)}
          />
          <div className="mt-16 grid gap-8 border-t border-rule-dark pt-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-4">
              <a href={enquiryPaths.website.hash} className="btn px-[min(1.75rem,8.4vw)]">
                {websites.action}
                <ArrowIcon />
              </a>
            </div>
            <div className="grid gap-4 lg:col-start-6 lg:col-end-[-1] [&_em]:font-semibold [&_em]:not-italic">
              <p className="max-w-[60ch]">
                <Emphasised text={websites.everyWebsite} />
              </p>
              <p className="max-w-[60ch]">
                <Emphasised text={care.includes} />
              </p>
              <p className="max-w-[60ch]">{fill(care.terms, { months: careTermMonths })}</p>
              {websites.notes.map((text) => (
                <p key={text} className="max-w-[64ch] text-[0.9375rem] text-mist">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container-page py-section">
        <PricingSoftware copy={software} />
      </div>
    </section>
  );
}
