import type { WorkflowCopy } from "@/content/copy/types";

/* Sample data only. It illustrates the kind of work, it is not a client case study (PRODUCT.md). */
export const workflow: WorkflowCopy = {
  caption: "Eine telefonische Bestellung im Restaurant",
  tag: "Beispielablauf",
  compare: "Abläufe vergleichen",
  flows: {
    today: {
      label: "Heute",
      steps: [
        "Ein Gast bestellt telefonisch, mitten im Abendgeschäft",
        "Jemand notiert die Bestellung auf Papier",
        "Der Zettel wird in die Küche gebracht",
        "Die Küche hat eine Frage zu Allergien, also ruft das Team den Gast zurück",
        "Der Gast ruft noch einmal an und fragt, ob das Essen fertig ist",
        "Nach Feierabend tippt jemand die Bestellungen in eine Tabelle",
      ],
      ticket: {
        heading: "Bestellung: Papierzettel",
        items: "2 Pasta, Salat? (kaum lesbar)",
        allergy: "Unbekannt. Gast zurückrufen.",
        status: "In der Küche nachfragen.",
      },
    },
    built: {
      label: "Mit eigener Software",
      steps: [
        "Der Gast bestellt auf Ihrer Website und wird dort gleich nach Allergien gefragt",
        "Die Bestellung erscheint auf dem Küchenbildschirm",
        "Der Gast bekommt eine SMS, sobald das Essen fertig ist",
        "Die Umsätze fließen direkt in Ihre Auswertungen",
      ],
      ticket: {
        heading: "Bestellung 0214 · Abholung 19:55",
        items: "2× Pasta al limone, 1× Insalata mista",
        allergy: "Schalenfrüchte (Nüsse). Beim Bestellen abgefragt.",
        status: ["Eingegangen 19:42", "In der Küche 19:44", "Fertig: Gast bekommt SMS"],
      },
    },
  },
  byHand: ". Status: Manuell erledigt",
  automatic: ". Status: Automatisch erledigt",
  counter: {
    label: "Manuelle Schritte",
    total: "von {total}",
    announcement: "{count} von {total} Schritten werden manuell erledigt",
  },
  ticket: {
    label: "Die Bestellung, wie die Küche sie sieht",
    sample: "Beispiel",
    items: "Gerichte",
    allergy: "Allergie",
    status: "Status",
  },
};
