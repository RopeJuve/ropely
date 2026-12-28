import { enquiry } from "@/content/copy/de/enquiry";
import { workflow } from "@/content/copy/de/workflow";
import type { SiteCopy } from "@/content/copy/types";

export const home: SiteCopy["home"] = {
  meta: {
    title: "Ropely: Websites, Onlineshops und Software aus Wiesbaden",
    description:
      "Ropely ist ein Digitalstudio aus Wiesbaden. Wir entwickeln Websites, Onlineshops, individuelle Software und Automatisierung, mit klaren Startpreisen für Websites.",
    shareTitle: "Ropely Digitalstudio",
    shareDescription: "Websites, Onlineshops und individuelle Software. Gestaltet und entwickelt in Wiesbaden.",
  },
  hero: {
    title: "Websites, Onlineshops und individuelle Software.",
    intro:
      "Von der professionellen Website bis zur individuellen Software: Ropely verwandelt Ihre Ideen in digitale Lösungen, die Ihr Unternehmen voranbringen. Wir sind ein Digitalstudio aus Wiesbaden und begleiten Sie von der ersten Idee bis zum erfolgreichen Livegang.",
    primaryAction: "Projekt anfragen",
    secondaryAction: "Leistungen entdecken",
    outcomesLabel: "Was sich für Sie ändert",
    outcomes: ["Mehr Kunden", "Weniger Verwaltungsaufwand", "Mehr Raum für Wachstum"],
  },
  services: {
    title: "Alles aus einer Hand.",
    intro:
      "Starten Sie mit einer einzelnen Leistung oder kombinieren Sie mehrere Lösungen. Ein erfolgreicher Onlineshop braucht eine vertrauenswürdige Website. Und eine Website kann durch passende digitale Werkzeuge im Hintergrund noch mehr für Ihr Unternehmen leisten.",
    services: [
      {
        name: "Websites & Landingpages",
        outcome: "Mehr Anfragen von den richtigen Besuchern.",
        detail:
          "Firmenwebsites und Landingpages, deren Texte und Gestaltung die Fragen beantworten, die Ihre Kunden vor dem ersten Anruf haben.",
      },
      {
        name: "Onlineshops",
        outcome: "Ihre Kunden kaufen einfach bei Ihnen ein, rund um die Uhr.",
        detail:
          "Shops, die sich im Alltag einfach verwalten lassen: Produkte, Zahlungen, Versand und Lagerbestand an einem Ort.",
      },
      {
        name: "Individuelle Software",
        outcome: "Tools, die zu Ihren Abläufen passen, statt umständlicher Notlösungen.",
        detail: "Interne Tools, Kundenportale und SaaS-Produkte, von der ersten Version bis zur Weiterentwicklung.",
      },
      {
        name: "Lösungen für Restaurants",
        outcome: "Direkt bestellen: einfacher für Ihre Gäste, reibungsloser für Ihr Team.",
        detail:
          "Online-Bestellungen über Ihre eigene Website, digitale Küchenanzeigen und automatische Statusbenachrichtigungen für Ihre Gäste. So erreichen Bestellungen Ihr Restaurant direkt – ohne unnötige Zwischenschritte.",
      },
      {
        name: "Automatisierung & Schnittstellen",
        outcome: "Weniger Routinearbeit, weniger manuelle Übergaben.",
        detail:
          "Wir verbinden die Programme und Schnittstellen (APIs), die Sie schon nutzen. So muss niemand mehr Angebote, Buchungen, Rechnungen und Berichte manuell übertragen.",
      },
    ],
  },
  software: {
    title: "Manchmal reicht eine Website nicht\u00a0aus.",
    intro:
      "Eine schöne Website bekommen Sie bei vielen Studios. Wir entwickeln auch die Software dahinter: für Bestellungen, Buchungen, Angebote und Auswertungen, abgestimmt auf die Arbeitsweise Ihres Teams. Wechseln Sie unten zwischen den beiden Varianten und sehen Sie den Unterschied.",
    workflow,
    products: {
      title: "Unsere eigenen Produkte",
      intro:
        "Einen Teil der Software, die wir entwickeln, betreiben wir auch selbst. Es ist die gleiche Arbeit, die wir für unsere Kunden leisten – täglich im Einsatz.",
      items: {
        plateVista: {
          pitch:
            "Ein Bestellsystem für Restaurants. Es verbindet das Smartphone der Gäste, Küche und Bar sowie die Verwaltung für Inhaber in Echtzeit.",
          action: "So funktioniert PlateVista",
        },
      },
    },
  },
  audience: {
    title: "Für wen wir arbeiten",
    statement: [
      "Wir arbeiten für ",
      { emphasis: "lokale Unternehmen" },
      ", die mehr passende Anfragen brauchen, ",
      { emphasis: "Gründer" },
      ", die aus einer Idee ein nutzbares Produkt machen, ",
      { emphasis: "Restaurants" },
      ", die Bestellungen direkt erhalten möchten, und ",
      { emphasis: "wachsende Teams" },
      ", denen Tabellen nicht mehr reichen.",
    ],
  },
  process: {
    title: "Ein Partner vom ersten Gespräch bis zum Livegang.",
    intro:
      "Strategie, Design und Entwicklung sitzen an einem Tisch. So geht nichts verloren, wie es zwischen mehreren Dienstleistern leicht passiert.",
    steps: [
      {
        name: "Erstgespräch",
        body: "Sie erzählen uns, was Ihr Unternehmen bremst und was Sie erreichen möchten. Wir stellen viele Fragen.",
      },
      {
        name: "Planung",
        body: "Sie erhalten einen klar definierten Leistungsumfang, ein schriftliches Angebot und einen realistischen Zeitplan. So wissen Sie von Anfang an, welche Leistungen enthalten sind und welche Kosten entstehen.",
      },
      {
        name: "Design & Entwicklung",
        body: "Beides kommt aus einem Team. Sie testen schon früh funktionierende Zwischenstände, statt nur Folien zu sehen.",
      },
      {
        name: "Launch & Betreuung",
        body: "Wir bringen alles online, prüfen, ob es funktioniert, und übergeben es Ihnen. Laufende Betreuung und weitere Verbesserungen sind optional.",
      },
    ],
    principles: [
      {
        term: "Klare Worte",
        description: "Wir erklären technische Entscheidungen so, dass Sie sie Ihrem Team weitergeben können.",
      },
      {
        term: "Für langfristigen Erfolg entwickelt",
        description: "Schnell, barrierearm und sicher, damit sich Ihre Investition auch nach dem Livegang auszahlt.",
      },
      {
        term: "Ein persönlicher Ansprechpartner",
        description: "Jemand, der Ihr Projekt kennt, statt einer Ticketnummer.",
      },
    ],
  },
  pricing: {
    title: "Klare Startpreise für Websites. Individuelle Angebote für Software.",
    intro:
      "Die Website-Erstellung ist eine einmalige Investition. Die monatliche Betreuung können Sie optional hinzubuchen. Vor Arbeitsbeginn erhalten Sie ein schriftliches Angebot.",
    websites: {
      title: "Websites und Landingpages",
      from: "ab",
      build: "einmalig für die Erstellung",
      popular: "Beliebteste Wahl",
      action: "Angebot anfordern",
      care: { title: "Optionale Betreuung", monthly: "{price} pro Monat", terms: "Separat buchbar, monatlich kündbar" },
      packages: {
        landing: {
          name: "Landingpage",
          includes: [
            "Eine professionelle Landingpage",
            "Klare Handlungsaufforderung",
            "Kontaktformular oder Kontaktlinks",
            "Responsives Design",
            "Technische SEO-Grundlagen",
          ],
          care: [
            "Hosting",
            "SSL-Zertifikat",
            "Backups",
            "Technische Überwachung",
            "Basis-Support",
            "Besucherstatistik",
          ],
        },
        business: {
          name: "Firmenwebsite",
          includes: [
            "Bis zu 6 Seiten",
            "Leistungen und Informationen zum Unternehmen",
            "Kontakt- oder Angebotsformular",
            "Responsives Design",
            "Technische SEO-Grundlagen",
          ],
          care: [
            "Alles aus der Landingpage-Betreuung",
            "30 Minuten kleine Inhaltsänderungen pro Monat",
            "Prüfung des Kontaktformulars",
            "Technische Updates",
            "Besucherstatistik",
          ],
        },
        businessPlus: {
          name: "Firmenwebsite Plus",
          includes: [
            "Bis zu 10 Seiten",
            "Individuelle Seitenstruktur",
            "Mehrsprachige Struktur",
            "Eine vereinbarte Zusatzfunktion, zum Beispiel Terminbuchung oder filterbare Galerie",
          ],
          care: [
            "Alles aus der Firmenwebsite-Betreuung",
            "60 Minuten kleine Inhaltsänderungen pro Monat",
            "Besucherstatistik mit Auswertung der Anfragen",
            "Kurzer Monatsbericht",
          ],
        },
      },
      everyWebsite: {
        title: "Bei jeder Website inklusive",
        includes: [
          "Responsives Design für alle Bildschirmgrößen",
          "Technische SEO-Grundlagen",
          "Einrichtung und Veröffentlichung",
          "Zwei Feedbackrunden",
        ],
      },
      optionalCare: {
        title: "Optionale monatliche Betreuung",
        body: "Hosting, Updates, Backups, technische Überwachung und Support – abhängig vom gewählten Paket. Sie buchen die Betreuung separat und können sie monatlich kündigen.",
      },
      ownership: {
        title: "Ihre Website bleibt Ihre Website",
        body: "Die Domain bleibt in Ihrem Besitz. Nach vollständiger Bezahlung erhalten Sie den vereinbarten Quellcode und die vereinbarten Nutzungsrechte. Sie können die Website auch ohne unsere monatliche Betreuung weiterbetreiben.",
      },
      notes: [
        "Die Preise für die Erstellung sind Startpreise: Der endgültige Preis richtet sich nach Umfang, Inhalten und gewünschten Funktionen. Domainverlängerungen, kostenpflichtige Tools und außergewöhnlich hohe Nutzung können gesondert berechnet werden.",
        "Nicht genutzte Minuten der Betreuung verfallen am Monatsende. Zusätzliche Arbeiten rechnen wir nach Ihrer Zustimmung pro Stunde ab.",
      ],
    },
    software: {
      title: "Individuelle Software & digitale Lösungen",
      price: "Individuelles Angebot",
      intro:
        "Sie haben einen bestimmten Ablauf, eine Produktidee oder eine Herausforderung im Unternehmen? Wir planen und entwickeln digitale Lösungen, die zu Ihren Anforderungen passen.",
      detail:
        "Jedes Softwareprojekt ist anders. Sobald wir Ihre Ziele, Ihre Anforderungen und den Umfang kennen, erhalten Sie ein individuelles Angebot mit einer nachvollziehbaren Kostenschätzung. Auch Onlineshops und Bestellsysteme für Restaurants kalkulieren wir pro Projekt.",
      action: "Projekt besprechen",
      examplesLabel: "Beispiele",
      examples: [
        "Webanwendungen und Dashboards",
        "Tools für Kunden oder interne Abläufe",
        "Anbindung von Schnittstellen (APIs)",
        "Automatisierte Abläufe",
        "Individuelle Funktionen",
      ],
    },
  },
  faq: {
    title: "Fragen vor dem Start.",
    cost: {
      question: "Was kostet eine Website?",
      answer:
        "Die Erstellung bezahlen Sie einmalig: Eine Landingpage beginnt bei {landing}, eine Firmenwebsite bei {business} und eine Firmenwebsite Plus bei {businessPlus}. Die monatliche Betreuung ist optional und kostet {landingCare}, {businessCare} oder {businessPlusCare} pro Monat, je nach Paket. Der endgültige Preis für die Erstellung hängt von Umfang, Inhalten und Funktionen ab. Bevor die Arbeit beginnt, erhalten Sie ein schriftliches Angebot mit dem Preis.",
    },
    questions: [
      {
        question: "Was ist in einem Website-Paket enthalten?",
        answer:
          "Gestaltung und Umsetzung, passende Darstellung auf allen Bildschirmgrößen, Grundeinrichtung für Suchmaschinen (SEO), Bereitstellung und Livegang sowie zwei Feedbackrunden. Texte und Bilder kommen von Ihnen, sofern im Angebot nichts anderes steht. Seiten oder Funktionen, die über den vereinbarten Umfang hinausgehen, bieten wir gesondert an.",
      },
      {
        question: "Wer bezahlt Hosting und Domain?",
        answer:
          "Wenn Sie die optionale Betreuung buchen, ist das Hosting darin enthalten. Ohne Betreuung bezahlen Sie einen Hosting-Anbieter Ihrer Wahl direkt. Die Domain wird auf Ihren Namen registriert, und die Verlängerung zahlen Sie direkt an den Anbieter.",
      },
      {
        question: "Wie entsteht der Preis für individuelle Software?",
        answer:
          "Jedes Softwareprojekt ist anders, deshalb nennen wir keinen Startpreis. Zuerst sprechen wir über Ihre Ziele, Abläufe und Anforderungen, dann legen wir gemeinsam den Umfang fest. Sie erhalten ein individuelles Angebot mit einer nachvollziehbaren Kostenschätzung, bevor wir etwas entwickeln.",
      },
      {
        question: "Wie geht es nach dem Livegang weiter?",
        answer:
          "Das entscheiden Sie: Sie können die Website selbst weiterbetreiben oder unsere monatliche Betreuung hinzubuchen. Sie umfasst Hosting, SSL-Zertifikat, Backups, technische Überwachung, eine Besucherstatistik und Basis-Support. Bei den beiden Firmenwebsite-Paketen kommen technische Updates und kleine Inhaltsänderungen dazu. Die Betreuung können Sie monatlich kündigen.",
      },
    ],
  },
  contact: {
    title: "Was möchten Sie mit Ihrem Unternehmen erreichen?",
    intro:
      "Schreiben Sie uns kurz, worum es geht. Wir melden uns mit gezielten Fragen und einer ehrlichen Einschätzung und entwickeln die passende digitale Lösung. Ob Website, Onlineshop oder Softwareidee – wir freuen uns auf Ihr Projekt.",
    form: enquiry,
  },
};
