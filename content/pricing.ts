/*
 * Website prices are introductory "from" prices: the final price follows the agreed scope.
 * Custom software has no published price until a repeatable scope and cost model exist.
 */

export const websitePackageKeys = ["landing", "business", "businessPlus"] as const;

export type WebsitePackageKey = (typeof websitePackageKeys)[number];

/** starting prices in whole euros; lib/price.ts writes them the way each language does */
export const websitePrices: Record<WebsitePackageKey, number> = { landing: 590, business: 790, businessPlus: 990 };
