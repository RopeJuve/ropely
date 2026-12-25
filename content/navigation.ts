export const mainNavigationKeys = ["services", "software", "process", "pricing"] as const;

export type NavKey = (typeof mainNavigationKeys)[number] | "contact";

/** each points to a section on the home page, so they also work from other pages */
export const navigationHrefs: Record<NavKey, `/#${string}`> = {
  services: "/#services",
  software: "/#software",
  process: "/#process",
  pricing: "/#pricing",
  contact: "/#contact",
};

/** a link with its label in the visitor's language */
export type NavItem = { href: string; label: string };
