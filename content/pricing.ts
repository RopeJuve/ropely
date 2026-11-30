/*
 * The Pricing section. Website prices are introductory "from" prices: the final price follows the agreed scope.
 * Custom software has no published price until a repeatable scope and cost model exist.
 */

export type WebsitePackage = {
  name: string;
  /** the starting price, shown as "From €…" */
  price: string;
  /** what this package adds on top of what every website includes */
  includes: readonly string[];
};

/** included in every website package, so the rows only list what differs */
export const websiteInclusions: readonly string[] = [
  "responsive design",
  "basic SEO setup",
  "deployment and launch",
  "two feedback rounds",
];

export const websitePackages: readonly WebsitePackage[] = [
  {
    name: "Landing page",
    price: "€590",
    includes: ["One page", "A clear call to action", "Contact form or contact links"],
  },
  {
    name: "Business website",
    price: "€790",
    includes: ["Up to 4 pages", "Services and business information", "Contact or quote-request form"],
  },
  {
    name: "Business website Plus",
    price: "€990",
    includes: [
      "Up to 5 pages with a tailored structure",
      "Contact and enquiry flow",
      "One agreed extra feature, such as booking integration, a filterable gallery or a second language",
    ],
  },
];

/** the kinds of work quoted per project */
export const customExamples: readonly string[] = [
  "Web applications and dashboards",
  "Customer or internal business tools",
  "API integrations",
  "Workflow automation",
  "Custom functionality",
];

/** what a care plan can cover, depending on the plan */
export const careInclusions: readonly string[] = [
  "Hosting coordination",
  "Technical monitoring",
  "Maintenance",
  "Backups where supported",
  "Defined small content updates",
  "Support",
];
