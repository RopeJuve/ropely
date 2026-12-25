import type { SiteCopy } from "@/content/copy/types";

export const plateVista: SiteCopy["plateVista"] = {
  meta: {
    title: "Plate Vista: sistem za naručivanje u restoranu | Ropely",
    description:
      "Plate Vista povezuje telefon gosta, tablu za šank i kuhinju i kontrolni panel vlasnika. Ispratite jednu porudžbinu, ekran po ekran.",
  },
  intro: {
    title: "Naručivanje u restoranu, od stola do\u00a0kuhinje.",
    intro:
      "Plate Vista je sistem za naručivanje koji smo razvili i održavamo u studiju Ropely. Gosti naručuju sa svog telefona, porudžbina odmah stiže na tablu za šank i kuhinju, a račun se ažurira sa svakim korakom.",
    primaryAction: "Zatražite prezentaciju",
    secondaryAction: "Pogledajte kako radi",
    caption:
      "Tabla sa porudžbinama za osoblje. Svi ekrani na ovoj stranici su iz sistema Plate Vista, na engleskom, i prikazuju probne podatke.",
    roles: [
      {
        term: "Gosti",
        description: "Naručuju i prate svoj račun na sopstvenom telefonu, bez ikakve instalacije.",
      },
      {
        term: "Šank i kuhinja",
        description: "Vide sve otvorene porudžbine na prvi pogled i ne gube nijednu, čak ni kada se veza prekine.",
      },
      {
        term: "Vlasnici",
        description: "Na jednom mestu upravljaju menijem, stolovima, osobljem i QR kodovima i prate prodaju.",
      },
    ],
  },
  flow: {
    title: "Jedna porudžbina, od stola do kuhinje i\u00a0nazad.",
    intro:
      "Ispratite jednu porudžbinu kroz sistem Plate Vista. Vlasnik, gost i osoblje vide istu porudžbinu, sa istim statusom, u istom trenutku.",
    who: { owner: "Vlasnik", guest: "Gost", staff: "Osoblje" },
    steps: {
      print: {
        title: "Odštampajte kod za svaki sto",
        body: "Vlasnik u kontrolnom panelu unosi meni i stolove, a zatim štampa po jednu QR karticu za svaki sto. Ako se kartica izgubi, novi kod dobijate jednim klikom.",
      },
      scan: {
        title: "Skeniranje i pregled menija",
        body: "Gost skenira karticu svojim telefonom. Bez aplikacije i bez naloga: meni se otvara u pregledaču i već zna za kojim stolom gost sedi.",
      },
      order: {
        title: "Naručivanje za stolom",
        body: "Jela se dodaju u korpu, po potrebi uz napomenu za kuhinju. Jedan dodir na dugme „Order now” (naruči sada) šalje porudžbinu, bez čekanja na konobara.",
      },
      board: {
        title: "Porudžbina stiže na tablu",
        body: "Porudžbina se pojavljuje na tabli za šank i kuhinju čim je poslata. Zatim prelazi iz kolone u kolonu: „New” (nova), „On the line” (u pripremi), „At the pass” (spremna za iznošenje) i „Served” (poslužena), a najstarije su prve. Tabla radi na računaru, tabletu i telefonu.",
      },
      floor: {
        title: "Porudžbinu može da primi i osoblje",
        body: "Pregled sale pokazuje koji su stolovi zauzeti i koliki je račun svakog od njih. Osoblje može da otvori sto i doda porudžbinu za goste koji radije naručuju uživo.",
      },
      bill: {
        title: "Račun prati porudžbinu",
        body: "Svaki korak osoblja odmah se vidi na računu gosta, pa gost zna da se njegova porudžbina priprema. Ukupan iznos je uvek ažuran.",
      },
    },
  },
  screens: {
    adminQr:
      "Stranica „QR Codes” (QR kodovi) u kontrolnom panelu: osam dugmića za stolove, izabran je sto 7, a pored je njegova kartica za štampu sa logotipom Plate Vista, QR kodom i velikim brojem stola.",
    guestMenu:
      "Meni za gosta na telefonu, za stolom 5: polje za pretragu, dugmad sa kategorijama, piva sa cenama i dugmadima za količinu, jedna stavka označena kao rasprodata i traka „View order” (pogledaj porudžbinu) sa 2 stavke za 9,70 €.",
    guestCart:
      "Korpa gosta: jedan lager i jedan pejl ejl sa dugmadima za količinu i napomenama, ukupno 9,70 € i dugme „Order now” (naruči sada).",
    guestBill:
      "Račun gosta: poslata porudžbina sa trakom napretka i oznakom „Pending” (na čekanju), stavke, dugmad za izmenu ili otkazivanje i ukupan iznos.",
    boardRail:
      "Tabla sa porudžbinama za osoblje, u četiri kolone: „New” (nova), „On the line” (u pripremi), „At the pass” (spremna za iznošenje) i „Served” (poslužena). Svaka porudžbina prikazuje sto, vreme od naručivanja, stavke i jednu radnju, na primer „Accept” (prihvati), „Start” (započni) ili „Served” (posluženo).",
    boardRailMobile:
      "Ista tabla na telefonu: kolona „New” (nova) sa porudžbinama za stolove 7 i 5, svaka sa dugmetom „Accept” (prihvati).",
    boardFloor:
      "Stolovi od 2 do 5 u pregledu sale za osoblje: tri su zauzeta, svaki sa jednom otvorenom porudžbinom, vremenom od naručivanja i trenutnim iznosom računa; sto 3 je slobodan.",
    boardTicket:
      "Prikaz stola 4 na tabli za osoblje: jedna porudžbina označena kao spremna i dve stavke koje je osoblje dodalo, ali još nisu poslate.",
  },
  close: {
    title: "Želite li sistem Plate Vista u svom\u00a0restoranu?",
    intro:
      "Recite nam nešto o svom restoranu. Pokazaćemo Vam kako Plate Vista radi i šta je potrebno da je podesimo za Vaše stolove i meni.",
    action: "Zatražite prezentaciju",
  },
};
