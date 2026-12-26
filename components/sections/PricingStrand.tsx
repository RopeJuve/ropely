import { PricingSoftware } from "@/components/sections/PricingSoftware";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Emphasised } from "@/components/ui/Emphasised";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";
import type { SiteLanguage } from "@/content/languages";
import { careTermMonths, websitePackageKeys } from "@/content/pricing";
import { fill } from "@/lib/fill";
import { formatWebsitePrices } from "@/lib/price";

const months = Array.from({ length: careTermMonths }, (_, month) => month);
const figure = "font-display font-bold tracking-[-0.045em] tabular-nums leading-none";

type PricingProps = { copy: SiteCopy["home"]["pricing"]; language: SiteLanguage };

/* The first year, drawn: a large knot for the build, one small knot for every month of care, then the strand is loose */
export function PricingStrand({ copy, language }: PricingProps) {
  const { websites, software, care } = copy;
  const prices = formatWebsitePrices(language);
  return (
    <section id="pricing" className="pt-[clamp(5rem,9vw,8rem)] pb-section" aria-labelledby="pricing-title">
      <div className="container-page">
        <SectionHeading id="pricing-title" title={copy.title}>
          {copy.intro}
        </SectionHeading>

        <h3 className="sr-only">{websites.title}</h3>
        <ul className="grid gap-20 lg:gap-24">
          {websitePackageKeys.map((key) => (
            <li key={key} className="grid lg:grid-cols-12 lg:gap-x-6">
              <div className="mb-6 lg:col-span-3 lg:mb-0">
                <h4 className="font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] font-bold tracking-[-0.025em]">
                  {websites.packages[key].name}
                </h4>
                <p className="mt-3 max-w-[24ch] text-[0.9375rem] text-slate">
                  {fill(websites.firstYear, { price: prices[key].firstYear })}
                </p>
              </div>

              {/* small screens: the strand runs down beside the two prices; from lg it runs across under them */}
              <div className="relative grid grid-cols-[1rem_1fr] gap-x-5 lg:col-span-9 lg:grid-cols-9 lg:gap-x-6">
                <span className="absolute top-3 bottom-0 left-1.75 w-0.5 bg-charcoal lg:hidden" aria-hidden="true" />
                <span className="relative mt-4 size-4 rounded-full bg-charcoal lg:hidden" aria-hidden="true" />
                <div className="grid lg:col-span-4 lg:row-span-3 lg:grid-rows-subgrid">
                  <p className="flex flex-wrap items-baseline gap-x-3 self-end">
                    <span className="text-slate">{websites.from}</span>
                    <span className={`${figure} text-[clamp(3.25rem,2rem+4vw,5.5rem)]`}>{prices[key].build}</span>
                    <span className="w-full pt-2 text-slate">{websites.build}</span>
                  </p>
                  <span className="relative my-6 hidden h-4 lg:block" aria-hidden="true">
                    <span className="absolute top-1.75 -right-8 left-2 h-0.5 bg-charcoal" />
                    <span className="absolute left-0 size-4 rounded-full bg-charcoal" />
                  </span>
                  <ul className="mt-4 grid max-w-[34ch] content-start gap-1.5 lg:mt-0">
                    {websites.packages[key].includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <span
                  className="relative mt-14 size-4 rounded-full border-2 border-charcoal bg-off-white lg:hidden"
                  aria-hidden="true"
                />
                <div className="mt-12 grid lg:col-span-5 lg:row-span-3 lg:mt-0 lg:grid-rows-subgrid">
                  <p className="self-end">
                    <span className={`${figure} block text-[clamp(1.75rem,1.3rem+1.4vw,2.75rem)] tracking-[-0.03em]`}>
                      {fill(websites.monthly, { price: prices[key].careMonthly })}
                    </span>
                    <span className="flex flex-wrap justify-between gap-x-6 pt-2 text-slate">
                      <span>{fill(care.term, { months: careTermMonths })}</span>
                      <span>{care.afterTerm}</span>
                    </span>
                  </p>
                  <span className="relative my-5 flex h-4 items-center lg:my-6" aria-hidden="true">
                    <span className="relative flex w-4/5 items-center justify-between before:absolute before:inset-x-0 before:h-0.5 before:bg-charcoal">
                      {months.map((month) => (
                        <span
                          key={month}
                          className="relative size-3 rounded-full border-2 border-charcoal bg-off-white"
                        />
                      ))}
                    </span>
                    {/* loose: from here on it can be cancelled */}
                    <span className="ml-1.5 h-0.5 flex-1 bg-[repeating-linear-gradient(to_right,var(--color-charcoal)_0_0.3125rem,transparent_0.3125rem_0.6875rem)]" />
                  </span>
                  <ul className="grid max-w-[40ch] content-start gap-1.5">
                    {websites.packages[key].care.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="grid content-start gap-4 text-lg/[1.55] lg:col-span-6 [&_em]:font-semibold [&_em]:not-italic">
            <p className="max-w-[52ch]">
              <Emphasised text={websites.everyWebsite} />
            </p>
            <p className="max-w-[52ch]">
              <Emphasised text={care.includes} />
            </p>
            <p className="max-w-[52ch]">{fill(care.terms, { months: careTermMonths })}</p>
          </div>
          <div className="lg:col-start-8 lg:col-end-[-1]">
            <a href={enquiryPaths.website.hash} className="btn px-[min(1.75rem,8.4vw)]">
              {websites.action}
              <ArrowIcon />
            </a>
            <div className="mt-6 grid gap-2 text-[0.9375rem] text-slate">
              {websites.notes.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)]">
          <PricingSoftware copy={software} />
        </div>
      </div>
    </section>
  );
}
