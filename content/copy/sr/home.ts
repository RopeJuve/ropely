import { enquiry } from "@/content/copy/sr/enquiry";
import { workflow } from "@/content/copy/sr/workflow";
import type { SiteCopy } from "@/content/copy/types";

export const home: SiteCopy["home"] = {
  meta: {
    title: "Ropely: veb-sajtovi, internet prodavnice i softver po meri",
    description:
      "Digitalni studio iz Visbadena u Nemačkoj. Izrada veb-sajtova, internet prodavnica, softvera po meri i automatizacije, uz jasne početne cene za veb-sajtove.",
    shareTitle: "Ropely, digitalni studio",
    shareDescription: "Veb-sajtovi, internet prodavnice i softver po meri. Dizajn i izrada u Visbadenu.",
  },
  hero: {
    title: "Veb-sajtovi, internet prodavnice i softver po\u00a0meri.",
    intro:
      "Ropely pomaže kompanijama da svoje ideje pretvore u funkcionalna digitalna rešenja – od profesionalnih veb-sajtova do softvera prilagođenog njihovim potrebama. Digitalni studio iz Visbadena u Nemačkoj, koji vodi ceo proces – od prve ideje do gotovog proizvoda.",
    primaryAction: "Pokrenite projekat",
    secondaryAction: "Pogledajte usluge",
    outcomesLabel: "Šta se za Vas menja",
    outcomes: ["Više klijenata", "Manje administrativnog posla", "Spremni za rast"],
  },
  services: {
    title: "Jedan studio za sve Vaše digitalne potrebe.",
    intro:
      "Izaberite jednu uslugu ili kombinujte više rešenja. Bilo da Vam je potreban profesionalan veb-sajt, internet prodavnica ili softver za svakodnevno poslovanje, kreiramo rešenje prilagođeno Vašim potrebama.",
    services: [
      {
        name: "Veb-sajtovi i landing stranice",
        outcome: "Profesionalno prisustvo na internetu koje privlači posetioce i pretvara ih u potencijalne klijente.",
        detail:
          "Veb-sajtovi za firme i landing stranice čiji tekst i dizajn odgovaraju na pitanja Vaših klijenata još pre nego što Vas pozovu.",
      },
      {
        name: "Internet prodavnice",
        outcome: "Prodajte putem interneta, u bilo koje doba dana.",
        detail: "Jednostavno upravljanje proizvodima, porudžbinama, plaćanjima, dostavom i zalihama na jednom mestu.",
      },
      {
        name: "Softver po meri",
        outcome: "Digitalni alati razvijeni prema načinu na koji Vaše poslovanje funkcioniše.",
        detail: "Interni alati, portali za klijente i softver na pretplatu (SaaS) – od prve verzije do svake sledeće.",
      },
      {
        name: "Rešenja za restorane",
        outcome: "Lakše direktno naručivanje za goste i jednostavniji svakodnevni rad za tim.",
        detail:
          "Digitalne porudžbine preko Vašeg veb-sajta, ekrani za kuhinju i obaveštenja za goste, kako bi Vam više porudžbina stizalo direktno.",
      },
      {
        name: "Automatizacija i integracije",
        outcome: "Povežite alate koje već koristite i automatizujte zadatke koji se ponavljaju.",
        detail:
          "Ponude, rezervacije, računi i izveštaji prenose se između Vaših alata i servisa, bez ručnog prepisivanja.",
      },
    ],
  },
  software: {
    title: "Neki problemi traže više od veb-sajta.",
    intro:
      "Mnogi studiji mogu da Vam naprave lep veb-sajt. Mi razvijamo i alate iza njega: za naručivanje, rezervacije, ponude i izveštaje, prilagođene načinu na koji Vaš tim već radi. Uporedite dve verzije ispod i pogledajte razliku.",
    workflow,
    products: {
      title: "Naši proizvodi",
      intro:
        "Deo softvera koji razvijamo je naš i sami brinemo o njegovom svakodnevnom radu. Isto to radimo i za svoje klijente.",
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
      " kojima je potrebno više upita od pravih klijenata, ",
      { emphasis: "osnivačima" },
      " koji ideju žele da pretvore u proizvod spreman za korišćenje, ",
      { emphasis: "restoranima" },
      " koji žele da im porudžbine stižu direktno, i ",
      { emphasis: "timovima koji rastu" },
      " i kojima tabele više nisu dovoljne.",
    ],
  },
  process: {
    title: "Jedan tim – od prvog razgovora do gotovog proizvoda.",
    intro:
      "Strategija, dizajn i razvoj su na jednom mestu, pa se ništa ne gubi u komunikaciji između različitih izvođača.",
    steps: [
      {
        name: "Upoznavanje",
        body: "Vi nam kažete šta usporava Vaše poslovanje i šta želite da postignete. Mi postavljamo mnogo pitanja.",
      },
      {
        name: "Planiranje",
        body: "Jasno definisan obim posla, pisana ponuda i realni rokovi. Pre početka znate šta dobijate i koliko to košta.",
      },
      {
        name: "Dizajn i izrada",
        body: "Dizajn i razvoj u jednom timu, uz radne verzije koje možete rano da isprobate, a ne samo prezentacije.",
      },
      {
        name: "Puštanje u rad i podrška",
        body: "Puštamo projekat u rad, proveravamo da li sve funkcioniše i predajemo Vam ga. Održavanje i dalja unapređenja su po izboru.",
      },
    ],
    principles: [
      {
        term: "Jasna komunikacija",
        description: "Tehničke odluke objašnjavamo jednostavno, tako da ih lako prenesete svom timu.",
      },
      {
        term: "Napravljeno da traje",
        description: "Brzo, bezbedno i dostupno svim korisnicima, da Vam se ulaganje isplati i posle puštanja u rad.",
      },
      { term: "Jedna osoba za kontakt", description: "Neko ko poznaje Vaš projekat, a ne broj tiketa." },
    ],
  },
  pricing: {
    title: "Veb-sajtovi po transparentnim početnim cenama. Softver uz ponudu po\u00a0meri.",
    intro:
      "Uvodne početne cene za izradu standardnih veb-sajtova. Pre početka svakog projekta dobijate pisanu ponudu sa jasno definisanim obimom posla, rokovima i cenom.",
    websites: {
      title: "Veb-sajtovi i landing stranice",
      everyWebsite: [
        { emphasis: "Svaki veb-sajt obuhvata" },
        " prikaz prilagođen svim uređajima, osnovno SEO podešavanje, postavljanje na server i objavljivanje, kao i dva kruga primedbi i izmena.",
      ],
      from: "Od",
      packages: {
        landing: {
          name: "Landing stranica",
          includes: ["Jedna stranica", "Jasan poziv na sledeći korak", "Kontakt forma ili linkovi za kontakt"],
        },
        business: {
          name: "Poslovni veb-sajt",
          includes: ["Do 4 stranice", "Informacije o uslugama i firmi", "Kontakt forma ili forma za traženje ponude"],
        },
        businessPlus: {
          name: "Poslovni veb-sajt Plus",
          includes: [
            "Do 5 stranica sa strukturom po meri",
            "Osmišljen put posetioca do kontakta i upita",
            "Jedna dogovorena dodatna funkcija, na primer integracija sa sistemom za rezervacije, galerija sa filterima ili drugi jezik",
          ],
        },
      },
      notes: [
        "Konačna cena zavisi od obima projekta, sadržaja i potrebnih funkcija. Za hosting, produženje domena i redovno održavanje dobijate posebnu ponudu, osim ako su izričito uključeni.",
        "Cene su konačne. Kao mali preduzetnik prema § 19 nemačkog Zakona o porezu na dodatu vrednost (UStG), Ropely ne obračunava PDV.",
      ],
      action: "Zatražite ponudu za veb-sajt",
    },
    software: {
      title: "Softver po meri i digitalna rešenja",
      price: "Ponuda po meri",
      intro:
        "Imate konkretan proces, ideju za proizvod ili poslovni izazov? Planiramo i razvijamo digitalna rešenja prema Vašim potrebama.",
      detail:
        "Svaki softverski projekat je drugačiji. Kada upoznamo Vaše ciljeve, zahteve i obim posla, dobijate ponudu po meri i transparentnu procenu projekta. I za internet prodavnice i sisteme za naručivanje u restoranima ponudu pravimo prema projektu.",
      action: "Razgovarajmo o projektu",
      examplesLabel: "Primeri",
      examples: [
        "Veb-aplikacije i kontrolni paneli",
        "Alati za klijente ili internu upotrebu",
        "API integracije",
        "Automatizacija radnih procesa",
        "Funkcije po meri",
      ],
    },
    care: {
      title: "Održavanje veb-sajta",
      optional: "Po izboru",
      intro:
        "Uz redovno tehničko održavanje Vaš veb-sajt ostaje bezbedan i ažuran i radi bez smetnji. Za održavanje dobijate posebnu ponudu, prema Vašem veb-sajtu.",
      includes:
        "U zavisnosti od plana: koordinacija hostinga, tehnički nadzor, održavanje, rezervne kopije gde je to podržano, unapred dogovorene manje izmene sadržaja i podrška.",
      note: "Produženje domena, plaćeni alati i neuobičajeno veliki obim korišćenja mogu se posebno naplatiti.",
    },
  },
  faq: {
    title: "Pitanja pre početka.",
    cost: {
      question: "Koliko košta veb-sajt?",
      answer:
        "Naše uvodne cene su: landing stranica od {landing}, poslovni veb-sajt od {business} i poslovni veb-sajt Plus od {businessPlus}. Konačna cena zavisi od obima, sadržaja i funkcija. Pre početka rada dobijate pisanu ponudu sa cenom.",
    },
    questions: [
      {
        question: "Šta je uključeno u paket za veb-sajt?",
        answer:
          "Dizajn i izrada, prikaz prilagođen svim uređajima, osnovno SEO podešavanje, postavljanje na server i objavljivanje, kao i dva kruga primedbi i izmena. Tekstove i slike dostavljate Vi, osim ako u ponudi piše drugačije. Za dodatne stranice ili funkcije van dogovorenog obima dobijate posebnu ponudu.",
      },
      {
        question: "Ko plaća hosting i domen?",
        answer:
          "Domen i nalog za hosting su Vaše vlasništvo, pa veb-sajt uvek ostaje Vaš. Pomažemo Vam da ih podesite, postavljamo veb-sajt i predajemo Vam pristup. Produženje domena i hosting plaćaju se pružaocu usluge i nisu deo cene veb-sajta.",
      },
      {
        question: "Kako određujete cenu softvera po meri?",
        answer:
          "Svaki softverski projekat je drugačiji, zato ne objavljujemo početnu cenu. Prvo razgovaramo o Vašim ciljevima, procesima i potrebama, a zatim zajedno definišemo obim posla. Pre početka izrade dobijate ponudu po meri sa transparentnom procenom.",
      },
      {
        question: "Šta se dešava posle puštanja u rad?",
        answer:
          "Redovno održavanje je po izboru i odvojeno od izrade veb-sajta. Plan održavanja može da obuhvati tehnički nadzor, održavanje, rezervne kopije gde je to podržano, unapred dogovorene manje izmene sadržaja i podršku, a ponudu pravimo prema Vašem veb-sajtu.",
      },
    ],
  },
  contact: {
    title: "Recite nam šta Vas usporava. Pokazaćemo Vam rešenje.",
    intro:
      "Dovoljna je kratka poruka. Javićemo Vam se sa pitanjima i iskrenim mišljenjem o tome šta vredi napraviti i šta je za to potrebno. Potrebna Vam je ponuda za veb-sajt ili imate ideju za softver? Počnite ovde.",
    form: enquiry,
  },
};
