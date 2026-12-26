import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { pageLanguage } from "@/app/pageLanguage";
import { PricingChoice } from "@/components/sections/PricingChoice";
import { PricingSteps } from "@/components/sections/PricingSteps";
import { PricingStrand } from "@/components/sections/PricingStrand";
import { siteCopy } from "@/content/copy";

/* Temporary: the three pricing designs side by side for the decision. Remove it with the two that aren't chosen. */
export const metadata: Metadata = { robots: { index: false } };

export default async function PricingVariant({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (!["a", "b", "c"].includes(variant)) notFound();
  const language = await pageLanguage();
  const copy = siteCopy[language].home.pricing;
  return (
    <main className="overflow-x-clip">
      {variant === "a" && <PricingStrand copy={copy} language={language} />}
      {variant === "b" && <PricingSteps copy={copy} language={language} />}
      {variant === "c" && <PricingChoice copy={copy} language={language} />}
    </main>
  );
}
