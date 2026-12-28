import type { EnquiryNeed, EnquiryPath } from "@/content/enquiry";
import type { NavKey } from "@/content/navigation";
import type { FlowStepKey, PlateVistaRole } from "@/content/plateVista";
import type { WebsitePackageKey } from "@/content/pricing";
import type { PlateVistaShot, ProductKey } from "@/content/products";

/*
 * The shape every site language's copy has. A missing entry, a list of the wrong length or a lost {placeholder}
 * fails the type check. Each part is named after the section or component that shows it, which receives only that part.
 *
 * All text is stored exactly as it is shown, including capitals. In headings and buttons, "\u00a0" keeps two words
 * on one line.
 */

/** a list of exactly `Length` entries, so no language can leave one out */
type ListOf<Item, Length extends number, Items extends readonly Item[] = readonly []> = Items["length"] extends Length
  ? Items
  : ListOf<Item, Length, readonly [...Items, Item]>;

/** text that must contain every {Key}, in whatever order the language needs; lib/fill.ts puts the values in */
export type Template<Key extends string> = string &
  ((Key extends string ? (text: `${string}{${Key}}${string}`) => void : never) extends (text: infer Text) => void
    ? Text
    : never);

/** running text in which some words stand out */
export type EmphasisedText = readonly (string | { emphasis: string })[];

type Heading = { title: string; intro: string };
type NamedText = { name: string; body: string };
type Definition = { term: string; description: string };
/** a website package: what building it includes, and what its optional care covers */
type PackageCopy<Includes extends number, Care extends number> = {
  name: string;
  includes: ListOf<string, Includes>;
  care: ListOf<string, Care>;
};
type Question = { question: string; answer: string };

/** the title and description search engines show */
export type PageMeta = { title: string; description: string };
/** what a shared link shows, where it differs from the search result */
type ShareMeta = { shareTitle: string; shareDescription: string };

export type MenuCopy = {
  /** the button that opens the menu, and the menu's heading */
  title: string;
  close: string;
};

export type HeaderCopy = {
  /** the logo link's accessible name */
  home: string;
  /** the accessible name of the main navigation */
  navigation: string;
  links: Record<NavKey, string>;
  menu: MenuCopy;
  /** what the language switcher is for: its accessible name in the header and the menu */
  languages: string;
};

export type EnquiryCopy = {
  fields: { name: string; email: string; company: string; optional: string; needs: string };
  needs: Record<EnquiryNeed, string>;
  /** the message field, which asks a different question on each path */
  paths: Record<EnquiryPath, { messageLabel: string; placeholder: string }>;
  submit: string;
  errors: { nameMissing: string; emailMissing: string; emailInvalid: string; messageTooShort: string };
  status: { idle: string; opened: string; unavailable: string };
  /** the email the form prepares: its subject, and the label before each answer */
  email: {
    subject: Template<"name">;
    subjectWithCompany: Template<"name" | "company">;
    name: string;
    email: string;
    company: string;
    needs: string;
  };
};

type TicketCopy<Status> = { heading: string; items: string; allergy: string; status: Status };

export type WorkflowCopy = {
  caption: string;
  tag: string;
  /** the accessible name of the switch between the two flows */
  compare: string;
  flows: {
    today: { label: string; steps: ListOf<string, 6>; ticket: TicketCopy<string> };
    /** the status lists what is done, what is happening now and what comes next */
    built: { label: string; steps: ListOf<string, 4>; ticket: TicketCopy<ListOf<string, 3>> };
  };
  /** read by screen readers after each step */
  byHand: string;
  automatic: string;
  counter: {
    label: string;
    total: Template<"total">;
    /** announced after a press of the switch */
    announcement: Template<"count" | "total">;
  };
  ticket: { label: string; sample: string; items: string; allergy: string; status: string };
};

export type SiteCopy = {
  /** the first link on every page, for keyboard users */
  skipLink: string;
  header: HeaderCopy;
  footer: { tagline: string; descriptor: string; location: string };

  home: {
    meta: PageMeta & ShareMeta;
    hero: {
      title: string;
      intro: string;
      primaryAction: string;
      secondaryAction: string;
      /** the accessible name of the three outcomes */
      outcomesLabel: string;
      outcomes: ListOf<string, 3>;
    };
    services: Heading & { services: ListOf<{ name: string; outcome: string; detail: string }, 5> };
    software: Heading & {
      workflow: WorkflowCopy;
      products: Heading & { items: Record<ProductKey, { pitch: string; action: string }> };
    };
    audience: { title: string; statement: EmphasisedText };
    process: Heading & { steps: ListOf<NamedText, 4>; principles: ListOf<Definition, 3> };
    pricing: Heading & {
      websites: {
        title: string;
        /** the word before a starting price */
        from: string;
        /** what the starting price pays for, after the price */
        build: string;
        /** marks the recommended package */
        popular: string;
        /** the button under every package */
        action: string;
        /** the optional care offered under every package; `terms` says how it is booked and cancelled */
        care: { title: string; monthly: Template<"price">; terms: string };
        packages: {
          landing: PackageCopy<5, 6>;
          business: PackageCopy<5, 5>;
          businessPlus: PackageCopy<4, 4>;
        };
        everyWebsite: { title: string; includes: ListOf<string, 4> };
        optionalCare: { title: string; body: string };
        ownership: { title: string; body: string };
        notes: ListOf<string, 2>;
      };
      software: {
        title: string;
        price: string;
        intro: string;
        detail: string;
        action: string;
        examplesLabel: string;
        examples: ListOf<string, 5>;
      };
    };
    faq: {
      title: string;
      /** the first question; its answer names both prices of every website package */
      cost: { question: string; answer: Template<WebsitePackageKey | `${WebsitePackageKey}Care`> };
      questions: ListOf<Question, 4>;
    };
    contact: Heading & { form: EnquiryCopy };
  };

  plateVista: {
    meta: PageMeta;
    intro: Heading & {
      primaryAction: string;
      secondaryAction: string;
      caption: string;
      roles: ListOf<Definition, 3>;
    };
    flow: Heading & {
      who: Record<PlateVistaRole, string>;
      steps: Record<FlowStepKey, { title: string; body: string }>;
    };
    /** image descriptions; the screens themselves are in English, so quote the names they show */
    screens: Record<PlateVistaShot, string>;
    close: Heading & { action: string };
  };

  notFound: { meta: PageMeta } & Heading & { homeAction: string; productAction: string };
};
