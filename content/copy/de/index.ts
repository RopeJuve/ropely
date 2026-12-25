import { home } from "@/content/copy/de/home";
import { plateVista } from "@/content/copy/de/plateVista";
import type { SiteCopy } from "@/content/copy/types";

export const de: SiteCopy = {
  skipLink: "Zum Inhalt springen",
  header: {
    home: "Ropely, Startseite",
    navigation: "Hauptmenü",
    links: {
      services: "Leistungen",
      software: "Software",
      process: "So arbeiten wir",
      pricing: "Preise",
      contact: "Projekt anfragen",
    },
    menu: { title: "Menü", close: "Schließen" },
    languages: "Sprache",
  },
  footer: {
    tagline: "Ideen mit Technologie verbinden.",
    descriptor: "Digitalstudio",
    location: "Wiesbaden, Deutschland",
  },
  home,
  plateVista,
  notFound: {
    meta: {
      title: "Seite nicht gefunden | Ropely",
      description:
        "Unter dieser Adresse gibt es auf der Website von Ropely keine Seite. Gehen Sie zur Startseite oder sehen Sie sich unsere Produkte an.",
    },
    title: "Diese Seite ist mit nichts\u00a0verbunden.",
    intro:
      "Vielleicht hat sich die Adresse geändert oder sie enthält einen Tippfehler. Diese beiden Links führen weiter.",
    homeAction: "Zur Startseite",
    productAction: "Plate Vista ansehen",
  },
};
