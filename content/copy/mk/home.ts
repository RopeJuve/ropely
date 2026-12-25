// STAND-IN: English text until the Macedonian translation is written (issue #11). Remove this line once it is.
import { enquiry } from "@/content/copy/mk/enquiry";
import { workflow } from "@/content/copy/mk/workflow";
import type { SiteCopy } from "@/content/copy/types";

export const home: SiteCopy["home"] = {
  meta: {
    title: "Ropely: websites, shops and custom software from Wiesbaden",
    description:
      "Ropely is a digital studio in Wiesbaden. We build websites, online shops, custom software and automation, with clear starting prices for websites.",
    shareTitle: "Ropely Digital Studio",
    shareDescription: "Websites, online shops and the software behind them. Designed and built in Wiesbaden.",
  },
  hero: {
    title: "Websites, shops and the software behind\u00a0them.",
    intro:
      "From professional websites to custom software, Ropely helps businesses turn ideas into useful digital products. A digital studio in Wiesbaden, with one team from first conversation to launch.",
    primaryAction: "Start a project",
    secondaryAction: "Explore services",
    outcomesLabel: "What changes for you",
    outcomes: ["More customers", "Less admin", "Room to grow"],
  },
  services: {
    title: "One studio for the whole build.",
    intro:
      "Start with one, or combine them. A shop needs a site people trust, and a busy site often needs a tool behind it.",
    services: [
      {
        name: "Websites & landing pages",
        outcome: "Turn more of the right visitors into enquiries.",
        detail:
          "Company sites and landing pages, written and designed around what your customers ask before they call.",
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
    ],
  },
  software: {
    title: "Some problems need more than a\u00a0website.",
    intro:
      "Plenty of studios can make you a good-looking site. We also build the tools behind it: ordering, booking, quoting and reporting, shaped around how your team already works. Switch between the two versions below to see the difference.",
    workflow,
    products: {
      title: "Our own products",
      intro:
        "Some of the software we build, we also run ourselves. It is the same work we do for clients, in daily use.",
      items: {
        plateVista: {
          pitch:
            "Restaurant ordering that connects the guest's phone, the kitchen and bar, and the owner's dashboard in real time.",
          action: "See how Plate Vista works",
        },
      },
    },
  },
  audience: {
    title: "Who we work with",
    statement: [
      "We work with ",
      { emphasis: "local businesses" },
      " that need more of the right enquiries, ",
      { emphasis: "founders" },
      " turning an idea into a product people can use, ",
      { emphasis: "restaurants" },
      " that want orders to come to them directly, and ",
      { emphasis: "growing teams" },
      " that have outgrown spreadsheets.",
    ],
  },
  process: {
    title: "One team, from first conversation to launch.",
    intro:
      "Strategy, design and engineering stay in one room, so nothing gets lost between people who never talk to each other.",
    steps: [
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
    ],
    principles: [
      { term: "Plain language", description: "We explain technical choices in words you can repeat to your team." },
      { term: "Built to last", description: "Fast, accessible and secure, so the work keeps paying off after launch." },
      { term: "One contact", description: "One person who knows your project, not a ticket number." },
    ],
  },
  pricing: {
    title: "Clear starting prices for websites. Tailored proposals for software.",
    intro:
      "Introductory prices for standard website projects. Every project gets a defined scope and a written proposal before work starts.",
    websites: {
      title: "Websites and landing pages",
      everyWebsite: {
        lead: "Every website includes",
        rest: "responsive design, basic SEO setup, deployment and launch, two feedback rounds.",
      },
      from: "From",
      packages: {
        landing: {
          name: "Landing page",
          includes: ["One page", "A clear call to action", "Contact form or contact links"],
        },
        business: {
          name: "Business website",
          includes: ["Up to 4 pages", "Services and business information", "Contact or quote-request form"],
        },
        businessPlus: {
          name: "Business website Plus",
          includes: [
            "Up to 5 pages with a tailored structure",
            "Contact and enquiry flow",
            "One agreed extra feature, such as booking integration, a filterable gallery or a second language",
          ],
        },
      },
      notes: [
        "Final pricing depends on project scope, content and required functionality. Hosting, domain renewals and ongoing care are quoted separately unless explicitly included.",
        "Prices are final. As a small business under §19 UStG, Ropely does not charge VAT.",
      ],
      action: "Request a website quote",
    },
    software: {
      title: "Custom software & digital solutions",
      price: "Tailored proposal",
      intro:
        "Have a specific process, product idea or business challenge? We plan and build tailored digital solutions around your requirements.",
      detail:
        "Every software project is different. After understanding your goals, requirements and scope, Ropely provides a tailored proposal and transparent project estimate. Online shops and restaurant ordering are quoted per project too.",
      action: "Discuss your project",
      examplesLabel: "Examples",
      examples: [
        "Web applications and dashboards",
        "Customer or internal business tools",
        "API integrations",
        "Workflow automation",
        "Custom functionality",
      ],
    },
    care: {
      title: "Website care",
      optional: "Optional",
      intro:
        "Keep your website secure, updated and working smoothly with ongoing technical care. Quoted separately to match your site.",
      includes:
        "Depending on the plan: hosting coordination, technical monitoring, maintenance, backups where supported, defined small content updates, support.",
      note: "Domain renewals, paid tools and exceptional usage may be billed separately.",
    },
  },
  faq: {
    title: "Questions before you start.",
    cost: {
      question: "What does a website cost?",
      answer:
        "Our introductory starting prices are: Landing page from {landing}, Business website from {business}, Business website Plus from {businessPlus}. The final price depends on your scope, content and functionality. You get a written proposal with the price before any work starts.",
    },
    questions: [
      {
        question: "What is included in a website package?",
        answer:
          "Design and build, a responsive layout, basic SEO setup, deployment and launch, and two feedback rounds. Texts and images come from you unless the proposal says otherwise. Extra pages or features beyond the agreed scope are quoted separately.",
      },
      {
        question: "Who pays for hosting and the domain?",
        answer:
          "You own your domain and hosting account, so the site always stays yours. We help you set them up, deploy the site and hand over access. Domain renewals and hosting fees are paid to the provider and are not part of the website price.",
      },
      {
        question: "How do you price custom software?",
        answer:
          "Every software project is different, so we don't publish a starting price. We first talk through your goals, process and requirements, then define the scope together. You receive a tailored proposal with a transparent estimate before anything is built.",
      },
      {
        question: "What happens after launch?",
        answer:
          "Ongoing care is optional and separate from building the site. A care plan can cover monitoring, maintenance, backups where supported, small defined content updates and support, and is quoted to match your site.",
      },
    ],
  },
  contact: {
    title: "Tell us what slows your business down. We’ll show you what to build.",
    intro:
      "A short message is enough. We’ll come back with questions, an honest view on what’s worth building and what it would take. Need a website quote or want to talk through a software idea? Either way, start here.",
    form: enquiry,
  },
};
