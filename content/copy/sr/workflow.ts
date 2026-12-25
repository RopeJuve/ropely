import type { WorkflowCopy } from "@/content/copy/types";

/* Sample data only. It illustrates the kind of work, it is not a client case study (PRODUCT.md). */
export const workflow: WorkflowCopy = {
  caption: "Jedna telefonska porudžbina u restoranu",
  tag: "Primer toka rada",
  compare: "Uporedite tokove rada",
  flows: {
    today: {
      label: "Danas",
      steps: [
        "Gost naručuje telefonom usred večernje gužve",
        "Neko porudžbinu zapisuje na papir",
        "Papir se nosi u kuhinju",
        "Kuhinja ima pitanje o alergiji, pa osoblje zove gosta",
        "Gost ponovo zove da pita da li je gotovo",
        "Na kraju dana porudžbine se prekucavaju u tabelu",
      ],
      ticket: {
        heading: "Porudžbina: papirić",
        items: "2 testenine, salata? (nečitko)",
        allergy: "Nepoznato. Pozvati gosta.",
        status: "Pitati kuhinju.",
      },
    },
    built: {
      label: "Uz sopstveni softver",
      steps: [
        "Gost naručuje preko Vašeg veb-sajta i odmah navodi alergije",
        "Porudžbina se pojavljuje na ekranu u kuhinji",
        "Gost dobija SMS kada je porudžbina spremna",
        "Prodaja se odmah beleži u Vašim izveštajima",
      ],
      ticket: {
        heading: "Br. 0214 · Preuzimanje 19:55",
        items: "2× Pasta al limone, 1× Insalata mista",
        allergy: "Orašasti plodovi. Navedeno pri naručivanju.",
        status: ["Primljena u 19:42", "U kuhinji od 19:44", "Spremna: gost dobija SMS"],
      },
    },
  },
  byHand: "(ručno)",
  automatic: "(automatski)",
  counter: {
    label: "Koraci koji se rade ručno",
    total: "od {total}",
    announcement: "Broj koraka koji se rade ručno: {count} od {total}",
  },
  ticket: {
    label: "Porudžbina kako je vidi kuhinja",
    sample: "Primer",
    items: "Stavke",
    allergy: "Alergije",
    status: "Status",
  },
};
