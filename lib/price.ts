import type { SiteLanguage } from "@/content/languages";
import { careTermMonths, websitePrices, type WebsitePackageKey } from "@/content/pricing";

export type WebsitePrice = {
  build: string;
  careMonthly: string;
  /** building the website and its care for the whole term */
  firstYear: string;
};

/** a whole euro amount the way the language writes it: "€590" in English, "590 €" in the others */
export function formatPrice(amount: number, language: SiteLanguage): string {
  return new Intl.NumberFormat(language, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    // Macedonian and Serbian would otherwise write 1190 but 11.900
    useGrouping: "always",
  }).format(amount);
}

/** one website package's prices, written for the language */
function formatWebsitePrice(key: WebsitePackageKey, language: SiteLanguage): WebsitePrice {
  const { build, careMonthly } = websitePrices[key];
  return {
    build: formatPrice(build, language),
    careMonthly: formatPrice(careMonthly, language),
    firstYear: formatPrice(build + careMonthly * careTermMonths, language),
  };
}

/** every website package's prices, written for the language */
export function formatWebsitePrices(language: SiteLanguage): Record<WebsitePackageKey, WebsitePrice> {
  return {
    landing: formatWebsitePrice("landing", language),
    business: formatWebsitePrice("business", language),
    businessPlus: formatWebsitePrice("businessPlus", language),
  };
}
