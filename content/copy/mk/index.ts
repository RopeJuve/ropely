import { home } from "@/content/copy/mk/home";
import { plateVista } from "@/content/copy/mk/plateVista";
import type { SiteCopy } from "@/content/copy/types";

export const mk: SiteCopy = {
  skipLink: "Прескокнете до содржината",
  header: {
    home: "Ropely, почетна страница",
    navigation: "Главна",
    links: {
      services: "Услуги",
      software: "Софтвер",
      process: "Како работиме",
      pricing: "Цени",
      contact: "Започнете проект",
    },
    menu: { title: "Мени", close: "Затворете" },
    languages: "Јазик",
  },
  footer: {
    tagline: "Ги поврзуваме идеите со технологијата.",
    descriptor: "Дигитално студио",
    location: "Висбаден, Германија",
  },
  home,
  plateVista,
  notFound: {
    meta: {
      title: "Страницата не е пронајдена | Ropely",
      description:
        "На оваа адреса нема страница на Ropely. Вратете се на почетната страница или разгледајте ги нашите производи.",
    },
    title: "Оваа страница не е поврзана со\u00a0ништо.",
    intro: "Адресата можеби е променета или погрешно напишана. Овие два линка ќе Ве одведат на вистинското место.",
    homeAction: "Одете на почетната страница",
    productAction: "Запознајте ја Plate Vista",
  },
};
