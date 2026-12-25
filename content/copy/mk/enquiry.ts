// STAND-IN: English text until the Macedonian translation is written (issue #11). Remove this line once it is.
import type { EnquiryCopy } from "@/content/copy/types";

export const enquiry: EnquiryCopy = {
  fields: {
    name: "Your name",
    email: "Email",
    company: "Company",
    optional: "(optional)",
    needs: "What do you need?",
  },
  needs: {
    website: "Website or landing page",
    shop: "Online shop",
    software: "Custom software",
    restaurant: "Restaurant ordering",
    automation: "Automation & integrations",
    care: "Website care",
    unsure: "Not sure yet",
  },
  paths: {
    general: {
      messageLabel: "What slows your business down?",
      placeholder: "For example: we take orders by phone and lose track during the rush.",
    },
    website: {
      messageLabel: "Tell us about your business and the site you need.",
      placeholder: "For example: a 4-page site for our physiotherapy practice, with online booking links.",
    },
    software: {
      messageLabel: "What process or problem should it solve?",
      placeholder: "For example: we take orders by phone and lose track during the rush.",
    },
  },
  submit: "Send enquiry",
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
  email: {
    subject: "Project enquiry from {name}",
    subjectWithCompany: "Project enquiry from {name}, {company}",
    name: "Name",
    email: "Email",
    company: "Company",
    needs: "Looking for",
  },
};
