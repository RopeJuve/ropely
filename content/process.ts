export type ProcessStep = { name: string; body: string };

export const processSteps: readonly ProcessStep[] = [
  {
    name: "Discover",
    body: "You tell us what slows the business down and what you want more of. We ask a lot of questions.",
  },
  {
    name: "Plan",
    body: "A defined scope, a written proposal and a realistic timeline. You know what you get and what it costs before we start.",
  },
  {
    name: "Design & build",
    body: "Design and engineering in one team, with working versions you can click through early, not just slides.",
  },
  {
    name: "Launch & support",
    body: "We launch, check everything works and hand it over. Ongoing care and further improvements are optional.",
  },
];

export type Principle = { term: string; description: string };

/** the promises listed under the process steps */
export const principles: readonly Principle[] = [
  { term: "Plain language", description: "We explain technical choices in words you can repeat to your team." },
  { term: "Built to last", description: "Fast, accessible and secure, so the work keeps paying off after launch." },
  { term: "One contact", description: "One person who knows your project, not a ticket number." },
];
