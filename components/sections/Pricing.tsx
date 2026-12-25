import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Emphasised } from "@/components/ui/Emphasised";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteCopy } from "@/content/copy/types";
import { enquiryPaths } from "@/content/enquiry";
import type { SiteLanguage } from "@/content/languages";
import { websitePackageKeys } from "@/content/pricing";
import { cx } from "@/lib/cx";
import { formatWebsitePrices } from "@/lib/price";

const rowTitle = "text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em] lg:col-span-4";
const price = "font-display text-[clamp(1.75rem,1.35rem+1.2vw,2.5rem)] leading-none font-semibold tracking-[-0.03em]";
/* the price is the headline of its row */
const displayPrice = cx(
  "flex join-in items-baseline gap-3 font-display font-bold tabular-nums",
  "text-[clamp(4.5rem,2rem+8.5vw,9rem)] leading-[0.85] tracking-[-0.055em]",
);
const note = "max-w-[60ch] text-[0.9375rem] text-slate";

type PricingProps = { copy: SiteCopy["home"]["pricing"]; language: SiteLanguage };

/* The prices are the composition: three figures at display size, with what each one buys beside it */
export function Pricing({ copy, language }: PricingProps) {
  const { websites, software, care } = copy;
  const prices = formatWebsitePrices(language);
  return (
    <section id="pricing" className="pt-[clamp(5rem,9vw,8rem)] pb-section" aria-labelledby="pricing-title">
      <div className="container-page">
        <SectionHeading id="pricing-title" title={copy.title}>
          {copy.intro}
        </SectionHeading>

        <h3 className="sr-only">{websites.title}</h3>
        <p className="mb-6 max-w-[60ch] text-lg/[1.55] [&_em]:font-semibold [&_em]:not-italic">
          <Emphasised text={websites.everyWebsite} />
        </p>
        <ul>
          {websitePackageKeys.map((key) => (
            <li
              key={key}
              className="grid gap-x-6 gap-y-5 border-t border-rule-light py-8 last:border-b lg:grid-cols-12 lg:items-end lg:py-10"
            >
              <h4 className="font-display text-2xl/[1.25] font-bold tracking-[-0.02em] lg:order-2 lg:col-span-3 lg:col-start-6">
                {websites.packages[key].name}
              </h4>
              <p className={cx(displayPrice, "lg:order-1 lg:col-span-5")}>
                <span className="font-sans text-base font-medium tracking-normal text-slate">{websites.from}</span>
                {prices[key]}
              </p>
              <ul className="grid max-w-[44ch] gap-1.5 text-slate lg:order-3 lg:col-start-9 lg:col-end-[-1]">
                {websites.packages[key].includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="grid gap-2 lg:col-span-7">
            {websites.notes.map((text) => (
              <p key={text} className={note}>
                {text}
              </p>
            ))}
          </div>
          {/* starts at the ninth column like the lists above; a longer label takes room from the eighth */}
          <div className="lg:col-start-8 lg:col-end-[-1] lg:min-w-[calc(80%-0.3rem)] lg:justify-self-end">
            <a href={enquiryPaths.website.hash} className="btn px-[min(1.75rem,8.4vw)]">
              {websites.action}
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)] grid gap-8 border-t border-charcoal pt-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-7">
            <h3 className="max-w-[18ch] text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.15] tracking-[-0.025em]">
              {software.title}
            </h3>
            <p className={cx(price, "mt-4")}>{software.price}</p>
            <p className="mt-6 max-w-[46ch] text-lg/[1.55]">{software.intro}</p>
            <p className="mt-4 max-w-[46ch] text-slate">{software.detail}</p>
            <a href={enquiryPaths.software.hash} className="mt-8 btn">
              {software.action}
              <ArrowIcon />
            </a>
          </div>
          <ul aria-label={software.examplesLabel} className="join-in join-from-below lg:col-start-9 lg:col-end-[-1]">
            {software.examples.map((example) => (
              <li
                key={example}
                className="border-t border-rule-light py-3.5 font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em] first:border-t-0 first:pt-0 lg:first:pt-1"
              >
                {example}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[clamp(4rem,8vw,6.5rem)] grid gap-4 border-t border-rule-light pt-8 lg:grid-cols-12 lg:gap-x-6">
          <h3 className={rowTitle}>
            {care.title} <span className="block text-lg font-semibold tracking-normal text-slate">{care.optional}</span>
          </h3>
          <p className="max-w-[34ch] text-lg/[1.55] lg:col-span-4">{care.intro}</p>
          <div className="grid gap-3 lg:col-start-9 lg:col-end-[-1]">
            <p className="text-slate">{care.includes}</p>
            <p className={note}>{care.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
