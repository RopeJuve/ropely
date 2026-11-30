/** the "What do you need?" choices in the enquiry form */
export const enquiryNeeds = [
  "Website or landing page",
  "Online shop",
  "Custom software",
  "Restaurant ordering",
  "Automation & integrations",
  "Website care",
  "Not sure yet",
] as const;

export type EnquiryNeed = (typeof enquiryNeeds)[number];

export const enquiryPathKeys = ["general", "website", "software"] as const;

/** where a visitor came from: a general "Start a project", or one of the two pricing paths */
export type EnquiryPath = (typeof enquiryPathKeys)[number];

export type EnquiryPathCopy = {
  /** the link target that opens this path; it is an anchor inside the contact section */
  hash: `#${string}`;
  /** the need that is ticked when the visitor arrives on this path */
  need: EnquiryNeed | null;
  messageLabel: string;
  placeholder: string;
};

export const enquiryPaths: Record<EnquiryPath, EnquiryPathCopy> = {
  general: {
    hash: "#contact",
    need: null,
    messageLabel: "What slows your business down?",
    placeholder: "For example: we take orders by phone and lose track during the rush.",
  },
  website: {
    hash: "#website-quote",
    need: "Website or landing page",
    messageLabel: "Tell us about your business and the site you need.",
    placeholder: "For example: a 4-page site for our physiotherapy practice, with online booking links.",
  },
  software: {
    hash: "#software-project",
    need: "Custom software",
    messageLabel: "What process or problem should it solve?",
    placeholder: "For example: we take orders by phone and lose track during the rush.",
  },
};

export const enquiryMessages = {
  errors: {
    nameMissing: "Please add your name so we know who to reply to.",
    emailMissing: "Please add your email address so we can reply.",
    emailInvalid: "That email address looks incomplete. Check for a missing @ or domain.",
    messageTooShort: "Tell us a little about your project, even one or two sentences.",
  },
  status: {
    idle: "Opens your email app with everything filled in, ready to send.",
    opened: "Your email app should now open with your enquiry filled in. Press send there to reach us.",
    unavailable: "Sorry, our enquiry inbox isn't connected yet. Please try again soon.",
  },
} as const;
