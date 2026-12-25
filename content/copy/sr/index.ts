import { home } from "@/content/copy/sr/home";
import { plateVista } from "@/content/copy/sr/plateVista";
import type { SiteCopy } from "@/content/copy/types";

export const sr: SiteCopy = {
  skipLink: "Pređite na sadržaj",
  header: {
    home: "Ropely, početna stranica",
    navigation: "Glavna navigacija",
    links: {
      services: "Usluge",
      software: "Softver",
      process: "Kako radimo",
      pricing: "Cene",
      contact: "Pokrenite projekat",
    },
    menu: { title: "Meni", close: "Zatvorite" },
    languages: "Jezik",
  },
  footer: {
    tagline: "Povezujemo ideje sa tehnologijom.",
    descriptor: "Digitalni studio",
    location: "Visbaden, Nemačka",
  },
  home,
  plateVista,
  notFound: {
    meta: {
      title: "Stranica nije pronađena | Ropely",
      description:
        "Ova adresa ne vodi ni do jedne stranice na veb-sajtu studija Ropely. Vratite se na početnu stranicu ili pogledajte naše proizvode.",
    },
    title: "Ova stranica nije povezana ni\u00a0sa\u00a0čim.",
    intro: "Adresa je možda promenjena ili sadrži grešku u kucanju. Ova dva linka odvešće Vas na pravo mesto.",
    homeAction: "Idite na početnu stranicu",
    productAction: "Pogledajte sistem Plate Vista",
  },
};
