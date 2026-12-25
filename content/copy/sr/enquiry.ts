import type { EnquiryCopy } from "@/content/copy/types";

export const enquiry: EnquiryCopy = {
  fields: {
    name: "Vaše ime",
    email: "Imejl",
    company: "Firma",
    optional: "(nije obavezno)",
    needs: "Šta Vam je potrebno?",
  },
  needs: {
    website: "Sajt ili landing stranica",
    shop: "Internet prodavnica",
    software: "Softver po meri",
    restaurant: "Naručivanje za restorane",
    automation: "Automatizacija i integracije",
    care: "Održavanje sajta",
    unsure: "Još ne znam",
  },
  paths: {
    general: {
      messageLabel: "Šta usporava Vaš posao?",
      placeholder: "Na primer: porudžbine primamo telefonom i u gužvi gubimo pregled.",
    },
    website: {
      messageLabel: "Recite nam nešto o svojoj firmi i sajtu koji Vam treba.",
      placeholder:
        "Na primer: sajt od 4 stranice za našu fizioterapeutsku ordinaciju, sa linkovima za zakazivanje preko interneta.",
    },
    software: {
      messageLabel: "Koji proces ili problem treba rešiti?",
      placeholder: "Na primer: porudžbine primamo telefonom i u gužvi gubimo pregled.",
    },
  },
  submit: "Pošaljite upit",
  errors: {
    nameMissing: "Unesite svoje ime da bismo znali kome odgovaramo.",
    emailMissing: "Unesite svoju imejl adresu da bismo mogli da Vam odgovorimo.",
    emailInvalid: "Imejl adresa deluje nepotpuno. Proverite da li nedostaje znak @ ili domen.",
    messageTooShort: "Napišite nam nešto o svom projektu, makar rečenicu ili dve.",
  },
  status: {
    idle: "Otvara Vašu aplikaciju za imejl sa popunjenim upitom, spremnim za slanje.",
    opened:
      "Vaša aplikacija za imejl trebalo bi sada da se otvori sa popunjenim upitom. Pošaljite ga odatle da bi stigao do nas.",
    unavailable: "Nažalost, prijem upita još nije povezan. Pokušajte ponovo uskoro.",
  },
  email: {
    // a colon instead of "od", which would need the name in the genitive
    subject: "Upit za projekat: {name}",
    subjectWithCompany: "Upit za projekat: {name}, {company}",
    name: "Ime",
    email: "Imejl",
    company: "Firma",
    needs: "Potrebno",
  },
};
