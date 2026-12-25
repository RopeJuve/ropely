// STAND-IN: English text until the Serbian translation is written (issue #12). Remove this line once it is.
import { home } from "@/content/copy/sr/home";
import { plateVista } from "@/content/copy/sr/plateVista";
import type { SiteCopy } from "@/content/copy/types";

export const sr: SiteCopy = {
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
    languages: "Jezik",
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
