export type Service = {
  name: string;
  /** what changes for the client, in one sentence */
  outcome: string;
  /** what we actually build */
  detail: string;
};

export const services: readonly Service[] = [
  {
    name: "Websites & landing pages",
    outcome: "Turn more of the right visitors into enquiries.",
    detail: "Company sites and landing pages, written and designed around what your customers ask before they call.",
  },
  {
    name: "Online shops",
    outcome: "Give customers a simple way to buy from you, any time.",
    detail: "Shops that are easy to run day to day: products, payments, shipping and stock in one place.",
  },
  {
    name: "Custom software",
    outcome: "Replace awkward workarounds with tools built around your process.",
    detail: "Internal tools, customer portals and SaaS products, from the first version to the next.",
  },
  {
    name: "Restaurant solutions",
    outcome: "Make direct ordering easier for guests and smoother for teams.",
    detail: "Ordering on your own site, kitchen screens and guest updates, so more orders come to you directly.",
  },
  {
    name: "Automation & integrations",
    outcome: "Reduce repetitive admin and manual hand-offs.",
    detail:
      "Connect the tools and APIs you already use so quotes, bookings, invoices and reports stop being copied by hand.",
  },
];
