/**
 * The "What do you need?" choices in the enquiry form, in order. These keys are what the form submits and what a
 * pricing link ticks; the words the visitor reads are in content/copy.
 */
export const enquiryNeeds = ["website", "shop", "software", "restaurant", "automation", "care", "unsure"] as const;

export type EnquiryNeed = (typeof enquiryNeeds)[number];

export const enquiryPathKeys = ["general", "website", "software"] as const;

/** where a visitor came from: a general "Start a project", or one of the two pricing paths */
export type EnquiryPath = (typeof enquiryPathKeys)[number];

export type EnquiryPathTarget = {
  /** the link target that opens this path; it is an anchor inside the contact section */
  hash: `#${string}`;
  /** the need that is ticked when the visitor arrives on this path */
  need: EnquiryNeed | null;
};

export const enquiryPaths: Record<EnquiryPath, EnquiryPathTarget> = {
  general: { hash: "#contact", need: null },
  website: { hash: "#website-quote", need: "website" },
  software: { hash: "#software-project", need: "software" },
};
