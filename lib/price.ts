import type { SiteLanguage } from "@/content/languages";
import { websitePrices, type WebsitePackageKey } from "@/content/pricing";

/** a whole euro amount the way the language writes it: "€590" in English, "590 €" in the others */
export function formatPrice(amount: number, language: SiteLanguage): string {
  return new Intl.NumberFormat(language, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(
    amount,
  );
}

/** every website package's starting price, written for the language */
export function formatWebsitePrices(language: SiteLanguage): Record<WebsitePackageKey, string> {
  return {
    landing: formatPrice(websitePrices.landing, language),
    business: formatPrice(websitePrices.business, language),
    businessPlus: formatPrice(websitePrices.businessPlus, language),
  };
}
