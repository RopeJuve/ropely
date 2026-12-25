import { enquiry } from "@/content/copy/sr/enquiry";
import { workflow } from "@/content/copy/sr/workflow";
import type { SiteCopy } from "@/content/copy/types";

export const home: SiteCopy["home"] = {
  meta: {
    title: "Ropely: sajtovi, prodavnice i softver po meri iz Visbadena",
    description:
      "Ropely je digitalni studio iz Visbadena. Pravimo sajtove, internet prodavnice, softver po meri i automatizaciju, uz jasne početne cene za sajtove.",
    shareTitle: "Ropely, digitalni studio",
    shareDescription: "Sajtovi, internet prodavnice i softver iza njih. Dizajn i izrada u Visbadenu.",
  },
  hero: {
    title: "Sajtovi, prodavnice i softver iza\u00a0njih.",
    intro:
      "Od profesionalnih sajtova do softvera po meri, Ropely pomaže firmama da ideje pretvore u korisne digitalne proizvode. Digitalni studio u Visbadenu, sa jednim timom od prvog razgovora do puštanja u rad.",
    primaryAction: "Započnite projekat",
    secondaryAction: "Pogledajte usluge",
    outcomesLabel: "Šta se za Vas menja",
    outcomes: ["Više kupaca", "Manje papira", "Prostor za rast"],
  },
  services: {
    title: "Jedan studio za ceo projekat.",
    intro:
      "Počnite od jedne usluge ili povežite više njih. Prodavnici je potreban sajt kojem ljudi veruju, a posećenom sajtu često i alat koji radi u pozadini.",
    services: [
      {
        name: "Sajtovi i landing stranice",
        outcome: "Pretvorite više pravih posetilaca u upite.",
        detail:
          "Sajtovi firmi i landing stranice, sa tekstom i dizajnom koji odgovaraju na pitanja Vaših kupaca pre nego što pozovu.",
      },
      {
        name: "Internet prodavnice",
        outcome: "Omogućite kupcima da jednostavno kupuju od Vas, u bilo koje vreme.",
        detail: "Prodavnice koje se lako vode iz dana u dan: proizvodi, plaćanje, dostava i zalihe na jednom mestu.",
      },
      {
        name: "Softver po meri",
        outcome: "Zamenite nezgrapna privremena rešenja alatima napravljenim prema Vašem načinu rada.",
        detail: "Interni alati, portali za kupce i softver na pretplatu (SaaS), od prve verzije do sledeće.",
      },
      {
        name: "Rešenja za restorane",
        outcome: "Olakšajte gostima direktno naručivanje, a timu svakodnevni rad.",
        detail:
          "Naručivanje na Vašem sajtu, ekrani u kuhinji i obaveštenja za goste, da više porudžbina stiže direktno Vama.",
      },
      {
        name: "Automatizacija i integracije",
        outcome: "Manje administracije koja se ponavlja i manje ručnog prosleđivanja.",
        detail:
          "Povezujemo alate i servise koje već koristite, da ponude, rezervacije, račune i izveštaje više niko ne prepisuje ručno.",
      },
    ],
  },
  software: {
    title: "Za neke probleme sajt nije\u00a0dovoljan.",
    intro:
      "Mnogi studiji mogu da Vam naprave sajt koji lepo izgleda. Mi pravimo i alate iza njega: za naručivanje, rezervacije, ponude i izveštaje, prilagođene načinu na koji Vaš tim već radi. Prebacite prikaz ispod sa jedne verzije na drugu i pogledajte razliku.",
    workflow,
    products: {
      title: "Naši proizvodi",
      intro:
        "Deo softvera koji pravimo i sami vodimo. To je isti posao koji radimo za klijente, u svakodnevnoj upotrebi.",
      items: {
        plateVista: {
          pitch:
            "Sistem za naručivanje u restoranu koji u realnom vremenu povezuje telefon gosta, kuhinju, šank i kontrolni panel vlasnika.",
          action: "Pogledajte kako radi Plate Vista",
        },
      },
    },
  },
  audience: {
    title: "Sa kim radimo",
    statement: [
      "Radimo sa ",
      { emphasis: "lokalnim firmama" },
      " kojima treba više pravih upita, ",
      { emphasis: "osnivačima" },
      " koji ideju pretvaraju u proizvod koji ljudi mogu da koriste, ",
      { emphasis: "restoranima" },
      " koji žele da im porudžbine stižu direktno, i ",
      { emphasis: "timovima koji rastu" },
      " i kojima tabele više nisu dovoljne.",
    ],
  },
  process: {
    title: "Jedan tim, od prvog razgovora do puštanja u rad.",
    intro:
      "Strategija, dizajn i razvoj ostaju na jednom mestu, pa se ništa ne gubi između ljudi koji međusobno ne razgovaraju.",
    steps: [
      {
        name: "Upoznavanje",
        body: "Vi nam kažete šta usporava posao i čega želite više. Mi postavljamo mnogo pitanja.",
      },
      {
        name: "Plan",
        body: "Definisan obim, pisana ponuda i realan vremenski plan. Pre početka znate šta dobijate i koliko to košta.",
      },
      {
        name: "Dizajn i izrada",
        body: "Dizajn i razvoj u jednom timu, uz radne verzije koje rano možete da isprobate, a ne samo slajdove.",
      },
      {
        name: "Puštanje u rad i podrška",
        body: "Puštamo projekat u rad, proveravamo da li sve radi i predajemo Vam ga. Održavanje i dalja unapređenja su po izboru.",
      },
    ],
    principles: [
      {
        term: "Razumljiv jezik",
        description: "Tehničke odluke objašnjavamo rečima koje možete da prenesete svom timu.",
      },
      {
        term: "Napravljeno da traje",
        description: "Brzo, bezbedno i dostupno svim korisnicima, da se ulaganje isplati i posle puštanja u rad.",
      },
      { term: "Jedan kontakt", description: "Jedna osoba koja poznaje Vaš projekat, a ne broj tiketa." },
    ],
  },
  pricing: {
    title: "Jasne početne cene za sajtove. Ponude po meri za softver.",
    intro:
      "Uvodne cene za standardne projekte izrade sajta. Za svaki projekat pre početka rada dobijate definisan obim i pisanu ponudu.",
    websites: {
      title: "Sajtovi i landing stranice",
      everyWebsite: [
        { emphasis: "Svaki sajt obuhvata" },
        " prikaz prilagođen svim uređajima, osnovno SEO podešavanje, postavljanje na server i objavljivanje, kao i dva kruga primedbi i izmena.",
      ],
      from: "Od",
      packages: {
        landing: {
          name: "Landing stranica",
          includes: ["Jedna stranica", "Jasan poziv na sledeći korak", "Formular ili linkovi za kontakt"],
        },
        business: {
          name: "Poslovni sajt",
          includes: ["Do 4 stranice", "Usluge i informacije o firmi", "Formular za kontakt ili zahtev za ponudu"],
        },
        businessPlus: {
          name: "Poslovni sajt Plus",
          includes: [
            "Do 5 stranica sa strukturom po meri",
            "Osmišljen put do kontakta i upita",
            "Jedna dogovorena dodatna funkcija, na primer povezivanje sa sistemom za rezervacije, galerija sa filterima ili drugi jezik",
          ],
        },
      },
      notes: [
        "Konačna cena zavisi od obima projekta, sadržaja i potrebnih funkcija. Za hosting, produženje domena i stalno održavanje dobijate posebnu ponudu, osim ako su izričito uključeni.",
        "Cene su konačne. Ropely je mali preduzetnik prema § 19 nemačkog Zakona o porezu na dodatu vrednost (UStG) i ne obračunava PDV.",
      ],
      action: "Zatražite ponudu za sajt",
    },
    software: {
      title: "Softver po meri i digitalna rešenja",
      price: "Ponuda po meri",
      intro:
        "Imate određen proces, ideju za proizvod ili poslovni izazov? Planiramo i pravimo digitalna rešenja prema Vašim zahtevima.",
      detail:
        "Svaki softverski projekat je drugačiji. Kada upoznamo Vaše ciljeve, zahteve i obim posla, dobijate ponudu po meri i jasnu procenu projekta. I za internet prodavnice i naručivanje u restoranima cenu određujemo po projektu.",
      action: "Razgovarajmo o projektu",
      examplesLabel: "Primeri",
      examples: [
        "Veb-aplikacije i kontrolni paneli",
        "Alati za kupce ili interni poslovni alati",
        "API integracije",
        "Automatizacija radnih procesa",
        "Funkcije po meri",
      ],
    },
    care: {
      title: "Održavanje sajta",
      optional: "Po izboru",
      intro:
        "Uz stalno tehničko održavanje Vaš sajt je bezbedan i ažuran i radi kako treba. Posebnu ponudu pravimo prema Vašem sajtu.",
      includes:
        "U zavisnosti od plana: koordinacija hostinga, tehnički nadzor, održavanje, rezervne kopije gde je to podržano, unapred definisane manje izmene sadržaja i podrška.",
      note: "Produženje domena, plaćeni alati i neuobičajeno velika potrošnja mogu se posebno naplatiti.",
    },
  },
  faq: {
    title: "Pitanja pre početka.",
    cost: {
      question: "Koliko košta sajt?",
      answer:
        "Naše uvodne cene su: landing stranica od {landing}, poslovni sajt od {business}, poslovni sajt Plus od {businessPlus}. Konačna cena zavisi od obima, sadržaja i funkcija. Pisanu ponudu sa cenom dobijate pre početka rada.",
    },
    questions: [
      {
        question: "Šta je uključeno u paket za sajt?",
        answer:
          "Dizajn i izrada, prikaz prilagođen svim uređajima, osnovno SEO podešavanje, postavljanje na server i objavljivanje, kao i dva kruga primedbi i izmena. Tekstove i slike dostavljate Vi, osim ako u ponudi piše drugačije. Za dodatne stranice ili funkcije van dogovorenog obima dobijate posebnu ponudu.",
      },
      {
        question: "Ko plaća hosting i domen?",
        answer:
          "Domen i nalog za hosting su Vaše vlasništvo, pa sajt uvek ostaje Vaš. Pomažemo Vam da ih podesite, postavljamo sajt i predajemo Vam pristup. Produženje domena i hosting plaćaju se pružaocu usluge i nisu deo cene sajta.",
      },
      {
        question: "Kako određujete cenu softvera po meri?",
        answer:
          "Svaki softverski projekat je drugačiji, zato ne objavljujemo početnu cenu. Prvo razgovaramo o Vašim ciljevima, procesu i zahtevima, a zatim zajedno određujemo obim. Pre nego što bilo šta napravimo, dobijate ponudu po meri sa jasnom procenom.",
      },
      {
        question: "Šta se dešava posle puštanja u rad?",
        answer:
          "Stalno održavanje je po izboru i odvojeno od izrade sajta. Plan održavanja može da obuhvati nadzor, održavanje, rezervne kopije gde je to podržano, unapred definisane manje izmene sadržaja i podršku, a ponudu pravimo prema Vašem sajtu.",
      },
    ],
  },
  contact: {
    title: "Recite nam šta Vas usporava. Pokazaćemo Vam rešenje.",
    intro:
      "Dovoljna je kratka poruka. Javićemo se sa pitanjima i iskreno Vam reći šta vredi napraviti i šta je za to potrebno. Treba Vam ponuda za sajt ili imate ideju za softver? Počnite ovde.",
    form: enquiry,
  },
};
