/** the "What do you need?" choices in the enquiry form */
export const enquiryNeeds = [
  "Website",
  "Online shop",
  "Custom software",
  "Restaurant ordering",
  "Automation",
  "Not sure yet",
] as const;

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
