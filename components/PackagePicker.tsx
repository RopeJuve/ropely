"use client";

import { useId, useState } from "react";

import type { SiteCopy } from "@/content/copy/types";
import { careTermMonths, websitePackageKeys, type WebsitePackageKey } from "@/content/pricing";
import { fill } from "@/lib/fill";
import type { WebsitePrice } from "@/lib/price";

type PackagePickerProps = {
  websites: Pick<
    SiteCopy["home"]["pricing"]["websites"],
    "title" | "from" | "build" | "monthly" | "firstYear" | "packages"
  >;
  care: Pick<SiteCopy["home"]["pricing"]["care"], "term" | "afterTerm">;
  prices: Record<WebsitePackageKey, WebsitePrice>;
};

/* All three packages stay in view with their prices; the chosen one is laid out in full beside them */
export function PackagePicker({ websites, care, prices }: PackagePickerProps) {
  const [chosen, setChosen] = useState<WebsitePackageKey>("business");
  const group = useId();
  const price = prices[chosen];
  const details = websites.packages[chosen];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
      <fieldset className="lg:col-span-4">
        <legend className="sr-only">{websites.title}</legend>
        {websitePackageKeys.map((key) => (
          <label
            key={key}
            htmlFor={`${group}-${key}`}
            className="group relative grid min-h-11 cursor-pointer grid-cols-[1rem_1fr] gap-x-4 gap-y-1.5 border-t border-rule-dark py-5 text-mist transition-colors last:border-b hover:text-off-white has-checked:text-off-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-lavender"
          >
            <input
              id={`${group}-${key}`}
              type="radio"
              name={group}
              value={key}
              checked={chosen === key}
              onChange={() => setChosen(key)}
              className="mt-1.5 size-4 shrink-0 appearance-none rounded-full border-2 border-mist outline-none checked:border-lavender checked:bg-lavender"
            />
            <span className="font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-[1.2] font-bold tracking-[-0.02em]">
              {websites.packages[key].name}
            </span>
            <span className="col-start-2 tabular-nums">
              {websites.from} {prices[key].build} {fill(websites.monthly, { price: prices[key].careMonthly })}
            </span>
          </label>
        ))}
      </fieldset>

      <div aria-live="polite" className="lg:col-start-6 lg:col-end-[-1]">
        <div key={chosen} className="animate-step-in motion-reduce:animate-none">
          <p className="sr-only">{details.name}</p>
          <p>
            <span className="text-lg text-mist">{websites.from}</span>
            <span className="block font-display text-[clamp(5rem,1.5rem+12vw,11.5rem)] leading-[0.9] font-bold tracking-[-0.06em] whitespace-nowrap tabular-nums">
              {price.build}
            </span>
            <span className="mt-4 block text-lg text-mist">{websites.build}</span>
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
            <ul className="grid content-start gap-2 border-t-2 border-off-white pt-5">
              {details.includes.map((line) => (
                <li key={line} className="max-w-[34ch]">
                  {line}
                </li>
              ))}
            </ul>
            <div className="border-t-2 border-lavender pt-5">
              <p className="font-display text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-none font-bold tracking-[-0.03em] tabular-nums">
                {fill(websites.monthly, { price: price.careMonthly })}
              </p>
              <p className="mt-2 text-mist">
                {fill(care.term, { months: careTermMonths })}
                <br />
                {care.afterTerm}
              </p>
              <ul className="mt-5 grid gap-2">
                {details.care.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 text-lg font-semibold">{fill(websites.firstYear, { price: price.firstYear })}</p>
        </div>
      </div>
    </div>
  );
}
