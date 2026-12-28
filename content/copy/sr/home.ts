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
      "Izrada veb-sajta je jednokratna investicija. Mesečno održavanje je opciono i možete ga dodati po želji. Pre početka rada dobijate pisanu ponudu.",
    websites: {
      title: "Veb-sajtovi i landing stranice",
      from: "Od",
      build: "jednokratno, za izradu",
      popular: "Najpopularniji izbor",
      action: "Zatražite ponudu",
      care: {
        title: "Opciono održavanje",
        monthly: "{price} mesečno",
        terms: "Ugovara se posebno, može se otkazati svakog meseca",
      },
      packages: {
        landing: {
          name: "Landing stranica",
          includes: [
            "Jedna profesionalna landing stranica",
            "Jasan poziv na sledeći korak",
            "Kontakt forma ili linkovi za kontakt",
            "Dizajn prilagođen svim uređajima",
            "Tehničke SEO osnove",
          ],
          care: [
            "Hosting",
            "SSL sertifikat",
            "Rezervne kopije",
            "Tehnički nadzor",
            "Osnovna podrška",
            "Statistika poseta",
          ],
        },
        business: {
          name: "Poslovni veb-sajt",
          includes: [
            "Do 6 stranica",
            "Informacije o uslugama i firmi",
            "Kontakt forma ili forma za traženje ponude",
            "Dizajn prilagođen svim uređajima",
            "Tehničke SEO osnove",
          ],
          care: [
            "Sve iz održavanja za landing stranicu",
            "30 minuta manjih izmena sadržaja mesečno",
            "Provera kontakt forme",
            "Tehnička ažuriranja",
            "Statistika poseta",
          ],
        },
        businessPlus: {
          name: "Poslovni veb-sajt Plus",
          includes: [
            "Do 10 stranica",
            "Individualna struktura stranica",
            "Višejezična struktura",
            "Jedna dogovorena dodatna funkcija, na primer zakazivanje termina ili galerija sa filterima",
          ],
          care: [
            "Sve iz održavanja za poslovni veb-sajt",
            "60 minuta manjih izmena sadržaja mesečno",
            "Statistika poseta sa analizom upita",
            "Kratak mesečni izveštaj",
          ],
        },
      },
      everyWebsite: {
        title: "Uključeno uz svaki veb-sajt",
        includes: [
          "Dizajn prilagođen svim veličinama ekrana",
          "Tehničke SEO osnove",
          "Postavljanje i objavljivanje",
          "Dva kruga primedbi i izmena",
        ],
      },
      optionalCare: {
        title: "Opciono mesečno održavanje",
        body: "Hosting, ažuriranja, rezervne kopije, tehnički nadzor i podrška – u zavisnosti od izabranog paketa. Održavanje se ugovara posebno i možete ga otkazati svakog meseca.",
      },
      ownership: {
        title: "Vaš veb-sajt ostaje Vaš",
        body: "Domen ostaje u Vašem vlasništvu. Nakon potpune uplate dobijate dogovoreni izvorni kod i dogovorena prava korišćenja. Veb-sajt možete da koristite i bez našeg mesečnog održavanja.",
      },
      notes: [
        "Cene izrade su početne: konačna cena zavisi od obima projekta, sadržaja i potrebnih funkcija. Produženje domena, plaćeni alati i neuobičajeno veliki obim korišćenja mogu se posebno naplatiti.",
        "Neiskorišćeni minuti održavanja se ne prenose u naredni mesec. Dodatni rad se naplaćuje po satu, kada ga odobrite.",
      ],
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
  },
  faq: {
    title: "Pitanja pre početka.",
    cost: {
      question: "Koliko košta veb-sajt?",
      answer:
        "Izradu plaćate jednokratno: landing stranica košta od {landing}, poslovni veb-sajt od {business}, a poslovni veb-sajt Plus od {businessPlus}. Mesečno održavanje je opciono i košta {landingCare}, {businessCare} ili {businessPlusCare} mesečno, u zavisnosti od paketa. Konačna cena izrade zavisi od obima, sadržaja i funkcija. Pre početka rada dobijate pisanu ponudu sa cenom.",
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
          "Ako izaberete opciono mesečno održavanje, hosting je uključen u njega. Bez održavanja hosting plaćate direktno pružaocu usluge po Vašem izboru. Domen se registruje na Vaše ime, a njegovo produženje plaćate direktno pružaocu usluge.",
      },
      {
        question: "Kako određujete cenu softvera po meri?",
        answer:
          "Svaki softverski projekat je drugačiji, zato ne objavljujemo početnu cenu. Prvo razgovaramo o Vašim ciljevima, procesima i potrebama, a zatim zajedno definišemo obim posla. Pre početka izrade dobijate ponudu po meri sa transparentnom procenom.",
      },
      {
        question: "Šta se dešava posle puštanja u rad?",
        answer:
          "Vi odlučujete: možete sami da vodite veb-sajt ili da dodate naše mesečno održavanje. Ono obuhvata hosting, SSL sertifikat, rezervne kopije, tehnički nadzor, statistiku poseta i osnovnu podršku, a poslovni paketi uključuju i tehnička ažuriranja i manje izmene sadržaja. Održavanje možete da otkažete svakog meseca.",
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
