// STAND-IN: English text until the Macedonian translation is written (issue #11). Remove this line once it is.
import { home } from "@/content/copy/mk/home";
import { plateVista } from "@/content/copy/mk/plateVista";
import type { SiteCopy } from "@/content/copy/types";

export const mk: SiteCopy = {
  skipLink: "Skip to content",
  header: {
    home: "Ropely, home",
    navigation: "Main",
    links: {
      services: "Services",
      software: "Software",
      process: "How we work",
      pricing: "Pricing",
      contact: "Start a project",
    },
    menu: { title: "Menu", close: "Close" },
    languages: "Јазик",
  },
  footer: {
    tagline: "Connecting ideas with technology.",
    descriptor: "Digital Studio",
    location: "Wiesbaden, Germany",
  },
  home,
  plateVista,
  notFound: {
    meta: {
      title: "Page not found | Ropely",
      description:
        "This address doesn't lead to a page on the Ropely site. Go back to the home page or see our products.",
    },
    title: "This page isn’t connected to\u00a0anything.",
    intro: "The address may have changed, or it has a typo. These two lead somewhere.",
    homeAction: "Go to the home page",
    productAction: "See Plate Vista",
  },
};
