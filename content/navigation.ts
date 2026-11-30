export type NavItem = { href: `/#${string}`; label: string };

/** links in the header; each points to a section on the home page, so they also work from other pages */
export const mainNavigation: readonly NavItem[] = [
  { href: "/#services", label: "Services" },
  { href: "/#software", label: "Software" },
  { href: "/#process", label: "How we work" },
  { href: "/#pricing", label: "Pricing" },
];

export const primaryAction: NavItem = { href: "/#contact", label: "Start a project" };
