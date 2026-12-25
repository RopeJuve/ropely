import type { SiteCopy } from "@/content/copy/types";

export const plateVista: SiteCopy["plateVista"] = {
  meta: {
    title: "Plate Vista: Bestellsystem für Restaurants von Ropely",
    description:
      "Plate Vista verbindet das Smartphone der Gäste, die Bestellübersicht in Bar und Küche und die Verwaltung für Inhaber. So läuft eine Bestellung, Bild für Bild.",
  },
  intro: {
    title: "Bestellen im Restaurant, vom Tisch bis in die\u00a0Küche.",
    intro:
      "Plate Vista ist ein Bestellsystem, das wir bei Ropely entwickelt haben und selbst betreiben. Gäste bestellen mit dem eigenen Smartphone, die Bestellung erscheint sofort in Bar und Küche, und die Rechnung ist bei jedem Schritt aktuell.",
    primaryAction: "Demo anfragen",
    secondaryAction: "So funktioniert es",
    caption:
      "Die Bestellübersicht für das Team. Alle Bilder auf dieser Seite stammen aus Plate Vista. Sie zeigen die englische Oberfläche mit Beispieldaten.",
    roles: [
      {
        term: "Gäste",
        description:
          "Bestellen mit dem eigenen Smartphone und behalten ihre Rechnung im Blick, ohne etwas zu installieren.",
      },
      {
        term: "Bar und Küche",
        description:
          "Sehen alle offenen Bestellungen auf einen Blick und verlieren keine, auch wenn die Verbindung abbricht.",
      },
      {
        term: "Inhaber",
        description: "Verwalten Speisekarte, Tische, Team und QR-Codes und sehen die Umsätze an einem Ort.",
      },
    ],
  },
  flow: {
    title: "Eine Bestellung, vom Tisch in die Küche und\u00a0zurück.",
    intro:
      "Begleiten Sie eine einzelne Bestellung durch Plate Vista. Inhaber, Gast und Team sehen dieselbe Bestellung mit demselben Status, im selben Moment.",
    who: { owner: "Inhaber", guest: "Gast", staff: "Team" },
    steps: {
      print: {
        title: "Ein QR-Code für jeden Tisch",
        body: "Der Inhaber legt in der Verwaltung Speisekarte und Tische an und druckt für jeden Tisch ein Kärtchen mit QR-Code. Geht eines verloren, lässt es sich mit einem Klick durch einen neuen Code ersetzen.",
      },
      scan: {
        title: "Scannen und Speisekarte ansehen",
        body: "Der Gast scannt das Kärtchen mit dem eigenen Smartphone. Ohne App und ohne Konto: Die Speisekarte öffnet sich im Browser und weiß schon, an welchem Tisch der Gast sitzt.",
      },
      order: {
        title: "Direkt am Tisch bestellen",
        body: "Die Gerichte kommen in den Warenkorb, bei Bedarf mit einer Notiz für die Küche. Ein Tipp auf „Order now“ (jetzt bestellen) schickt die Bestellung ab, ohne dass der Gast erst die Bedienung heranwinken muss.",
      },
      board: {
        title: "Der Bon erscheint in der Übersicht",
        body: "Sobald der Gast bestellt, erscheint die Bestellung als Bon in Bar und Küche. Jeder Bon rückt Schritt für Schritt weiter: „New“ (neu), „On the line“ (in Zubereitung), „At the pass“ (bereit zum Servieren) und „Served“ (serviert). Die ältesten stehen vorn. Das funktioniert am Computer, auf dem Tablet und auf dem Smartphone.",
      },
      floor: {
        title: "Auch persönlich aufnehmen",
        body: "Die Tischübersicht zeigt, welche Tische besetzt sind und welcher Betrag jeweils offen ist. Möchten Gäste lieber persönlich bestellen, öffnet das Team den Tisch und trägt die Bestellung ein.",
      },
      bill: {
        title: "Die Rechnung läuft mit",
        body: "Jeder Schritt des Teams ist sofort auf der Rechnung des Gastes zu sehen. So weiß der Gast, dass seine Bestellung in Arbeit ist. Die Summe ist immer aktuell.",
      },
    },
  },
  screens: {
    adminQr:
      "Die Seite „QR Codes“ in der Verwaltung: acht Schaltflächen für Tische, ausgewählt ist Tisch 7, daneben das druckbare Kärtchen mit dem Logo von Plate Vista, einem QR-Code und einer großen Tischnummer.",
    guestMenu:
      "Die Speisekarte auf dem Smartphone an Tisch 5: ein Suchfeld, Schaltflächen für die Kategorien, Biere mit Preisen und Mengenauswahl, ein ausverkaufter Artikel und die Leiste „View order“ (Bestellung ansehen) mit 2 Artikeln für 9,70 €.",
    guestCart:
      "Der Warenkorb des Gastes: ein Lager und ein Pale Ale mit Mengenauswahl und Notizen, die Summe von 9,70 € und die Schaltfläche „Order now“ (jetzt bestellen).",
    guestBill:
      "Die Rechnung des Gastes: die abgeschickte Bestellung mit einem Fortschrittsbalken und dem Status „Pending“ (ausstehend), die Artikel, Schaltflächen zum Ändern und Stornieren und die Summe.",
    boardRail:
      "Die Bestellübersicht für das Team mit Bons in vier Spalten: „New“ (neu), „On the line“ (in Zubereitung), „At the pass“ (bereit zum Servieren) und „Served“ (serviert). Jeder Bon zeigt den Tisch, die Zeit seit der Bestellung, die Artikel und eine Aktion wie „Accept“ (annehmen), „Start“ (beginnen) oder „Served“.",
    boardRailMobile:
      "Dieselbe Bestellübersicht auf dem Smartphone: die Spalte „New“ (neu) mit Bons für Tisch 7 und Tisch 5, jeweils mit der Schaltfläche „Accept“ (annehmen).",
    boardFloor:
      "Die Tische 2 bis 5 in der Tischübersicht des Teams: Drei sind besetzt, jeweils mit einer offenen Bestellung, der Zeit seit der Bestellung und dem bisherigen Betrag. Tisch 3 ist frei.",
    boardTicket:
      "Der Bon von Tisch 4 in der Ansicht des Teams: Eine Bestellung ist als fertig markiert, zwei vom Team hinzugefügte Artikel sind noch nicht abgeschickt.",
  },
  close: {
    title: "Plate Vista für Ihr\u00a0Restaurant?",
    intro:
      "Erzählen Sie uns von Ihrem Restaurant. Wir führen Ihnen Plate Vista vor und besprechen, was nötig ist, um es für Ihre Tische und Ihre Speisekarte einzurichten.",
    action: "Demo anfragen",
  },
};
