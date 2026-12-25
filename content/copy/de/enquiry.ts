import type { EnquiryCopy } from "@/content/copy/types";

export const enquiry: EnquiryCopy = {
  fields: {
    name: "Ihr Name",
    email: "E-Mail",
    company: "Unternehmen",
    optional: "(optional)",
    needs: "Was brauchen Sie?",
  },
  needs: {
    website: "Website oder Landingpage",
    shop: "Onlineshop",
    software: "Individuelle Software",
    restaurant: "Bestellsystem für Restaurants",
    automation: "Automatisierung & Schnittstellen",
    care: "Website-Betreuung",
    unsure: "Noch nicht sicher",
  },
  paths: {
    general: {
      messageLabel: "Was möchten Sie in Ihrem Unternehmen verbessern?",
      placeholder: "Zum Beispiel: Wir nehmen Bestellungen telefonisch an und verlieren zu Stoßzeiten den Überblick.",
    },
    website: {
      messageLabel: "Erzählen Sie uns von Ihrem Unternehmen und der Website, die Sie brauchen.",
      placeholder:
        "Zum Beispiel: eine Website mit 4 Seiten für unsere Physiotherapiepraxis, mit Links zur Online-Terminbuchung.",
    },
    software: {
      messageLabel: "Um welchen Ablauf oder welches Problem geht es?",
      placeholder: "Zum Beispiel: Wir nehmen Bestellungen telefonisch an und verlieren zu Stoßzeiten den Überblick.",
    },
  },
  submit: "Anfrage senden",
  errors: {
    nameMissing: "Bitte geben Sie Ihren Namen an, damit wir wissen, wem wir antworten.",
    emailMissing: "Bitte geben Sie Ihre E-Mail-Adresse an, damit wir Ihnen antworten können.",
    emailInvalid:
      "Diese E-Mail-Adresse scheint unvollständig zu sein. Fehlt vielleicht das @ oder die Endung, zum Beispiel .de?",
    messageTooShort: "Bitte beschreiben Sie Ihr Projekt kurz. Ein oder zwei Sätze genügen.",
  },
  status: {
    idle: "Öffnet Ihr E-Mail-Programm mit der fertig ausgefüllten Anfrage. Sie müssen sie nur noch abschicken.",
    opened:
      "Ihr E-Mail-Programm sollte sich jetzt mit der ausgefüllten Anfrage öffnen. Schicken Sie die E-Mail dort ab, damit sie uns erreicht.",
    unavailable:
      "Unser Postfach für Anfragen ist leider noch nicht eingerichtet. Bitte versuchen Sie es in Kürze noch einmal.",
  },
  email: {
    subject: "Projektanfrage von {name}",
    subjectWithCompany: "Projektanfrage von {name}, {company}",
    name: "Name",
    email: "E-Mail",
    company: "Unternehmen",
    needs: "Interesse an",
  },
};
