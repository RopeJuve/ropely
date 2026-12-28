/*
 * A website has two prices: building it, once, and its care, every month. Building is a "from" price, because the final
 * price follows the agreed scope. Care is optional: it is booked separately and can be cancelled every month.
 * Custom software has no published price until a repeatable scope and cost model exist.
 */

export const websitePackageKeys = ["landing", "business", "businessPlus"] as const;

export type WebsitePackageKey = (typeof websitePackageKeys)[number];

/**
 * whole euros; lib/price.ts writes them the way each language does. The owner wants the digits of every price to add up
 * to 8, adding again while there are two digits: 1790 is 17, and 17 is 8.
 */
export const websitePrices: Record<WebsitePackageKey, { build: number; careMonthly: number }> = {
  landing: { build: 350, careMonthly: 53 },
  business: { build: 1250, careMonthly: 71 },
  businessPlus: { build: 1790, careMonthly: 89 },
};

/** the package the pricing section recommends */
export const recommendedPackage = "business" satisfies WebsitePackageKey;
