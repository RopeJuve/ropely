import type { SiteCopy } from "@/content/copy/types";
import type { SiteLanguage } from "@/content/languages";
import { careTermMonths } from "@/content/pricing";
import { fill } from "@/lib/fill";
import { formatWebsitePrices } from "@/lib/price";

type FaqProps = { copy: SiteCopy["home"]["faq"]; language: SiteLanguage };

/* Plain questions, answered once: native disclosure, divided by hairlines */
export function Faq({ copy, language }: FaqProps) {
  const { question, answer } = copy.cost;
  const { landing, business, businessPlus } = formatWebsitePrices(language);
  const prices = {
    landing: landing.build,
    landingCare: landing.careMonthly,
    business: business.build,
    businessCare: business.careMonthly,
    businessPlus: businessPlus.build,
    businessPlusCare: businessPlus.careMonthly,
    months: careTermMonths,
  };
  const questions = [{ question, answer: fill(answer, prices) }, ...copy.questions];
  return (
    <section id="faq" className="pb-section" aria-labelledby="faq-title">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <h2
          id="faq-title"
          className="max-w-[12ch] join-in text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.1] tracking-[-0.03em] lg:col-span-4"
        >
          {copy.title}
        </h2>
        <div className="lg:col-start-6 lg:col-end-[-1]">
          {questions.map((item) => (
            <details key={item.question} className="group border-t border-rule-light last:border-b">
              <summary
                className={
                  "group/row flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.1875rem]/[1.4] font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden"
                }
              >
                <span className="transition-transform group-hover/row:translate-x-2 motion-reduce:transition-none">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 transition-transform duration-300 group-hover/row:rotate-90 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-charcoal after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-charcoal after:transition-transform group-open:after:scale-y-0 motion-reduce:transition-none motion-reduce:after:transition-none"
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-slate">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
