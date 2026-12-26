/*
 * A website has two prices: building it, once, and its care, every month. Building is a "from" price, because the final
 * price follows the agreed scope. Care is part of every website for the first months (careTermMonths).
 * Custom software has no published price until a repeatable scope and cost model exist.
 */

export const websitePackageKeys = ["landing", "business", "businessPlus"] as const;

export type WebsitePackageKey = (typeof websitePackageKeys)[number];

/** whole euros; lib/price.ts writes them the way each language does */
export const websitePrices: Record<WebsitePackageKey, { build: number; careMonthly: number }> = {
  landing: { build: 390, careMonthly: 29 },
  business: { build: 1190, careMonthly: 49 },
  businessPlus: { build: 1790, careMonthly: 79 },
};

/** how long care is part of every website; after that it can be cancelled every month */
export const careTermMonths = 12;
