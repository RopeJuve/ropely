// STAND-IN: English text until the Macedonian translation is written (issue #11). Remove this line once it is.
import type { SiteCopy } from "@/content/copy/types";

export const plateVista: SiteCopy["plateVista"] = {
  meta: {
    title: "Plate Vista: restaurant ordering by Ropely",
    description:
      "Plate Vista connects the guest's phone, the bar and kitchen board and the owner's dashboard. See how one order moves through it, screen by screen.",
  },
  intro: {
    title: "Restaurant ordering, from the table to the\u00a0kitchen.",
    intro:
      "Plate Vista is an ordering system we built and run at Ropely. Guests order from their own phone, the order lands on the bar and kitchen board, and their bill keeps up with every step.",
    primaryAction: "Ask for a demo",
    secondaryAction: "See how it works",
    caption: "The staff order board. All screens on this page come from Plate Vista and show sample data.",
    roles: [
      {
        term: "Guests",
        description: "Order and follow their bill from their own phone, with nothing to install.",
      },
      {
        term: "Bar and kitchen",
        description: "See every open ticket at a glance and never lose one, even when the connection drops.",
      },
      {
        term: "Owners",
        description: "Manage the menu, tables, staff and QR codes, and see sales in one place.",
      },
    ],
  },
  flow: {
    title: "One order, from the table to the kitchen and\u00a0back.",
    intro:
      "Follow a single order through Plate Vista. Owner, guest and staff each see the same order, with the same status, at the same moment.",
    who: { owner: "Owner", guest: "Guest", staff: "Staff" },
    steps: {
      print: {
        title: "Print a code for every table",
        body: "The owner sets up the menu and the tables in the dashboard, then prints one QR card per table. A lost card can be replaced with a new code in one click.",
      },
      scan: {
        title: "Scan and browse the menu",
        body: "The guest scans the card with their own phone. No app and no account: the menu opens in the browser, already knowing which table they sit at.",
      },
      order: {
        title: "Order from the table",
        body: "Dishes go into a cart, with a note for the kitchen if needed. One tap on Order now sends it, without waiting to catch a waiter's eye.",
      },
      board: {
        title: "The ticket lands on the board",
        body: "The order appears on the bar and kitchen board the moment it is placed. Each ticket moves along the rail, from New to On the line, At the pass and Served, with the oldest first. It works on a desktop, a tablet or a phone.",
      },
      floor: {
        title: "Take orders at the table, too",
        body: "The floor shows which tables are seated and what each one owes. Staff can open a table and add an order for guests who would rather ask a person.",
      },
      bill: {
        title: "The bill follows along",
        body: "Every step staff take shows up on the guest's bill straight away, so they can see their order is being made. The total is always up to date.",
      },
    },
  },
  screens: {
    adminQr:
      "The admin dashboard's QR Codes page: eight table buttons with table 7 selected, and its printable card with the Plate Vista logo, a QR code and a large table number.",
    guestMenu:
      "The guest menu on a phone at table 5: a search field, category chips, beers with prices and quantity steppers, one item marked sold out, and a View order bar with 2 items for 9,70 €.",
    guestCart:
      "The guest's cart sheet: a lager and a pale ale with quantity controls and notes, a total of 9,70 € and an Order now button.",
    guestBill:
      "The guest's bill sheet: the placed order with a progress bar marked Pending, the items, buttons to edit or cancel, and the total.",
    boardRail:
      "The staff order board as a rail of tickets in four columns: New, On the line, At the pass and Served. Each ticket shows the table, the time since ordering, the items and one action such as Accept, Start or Served.",
    boardRailMobile:
      "The same order board on a phone: the New column with tickets for tables 7 and 5, each with an Accept button.",
    boardFloor:
      "Tables 2 to 5 on the staff floor view: three are seated, each with one open order, the time since ordering and the running check; table 3 is free.",
    boardTicket:
      "Table 4's ticket on the staff board: one order marked ready, and two items added by staff that are not sent yet.",
  },
  close: {
    title: "Want Plate Vista in your\u00a0restaurant?",
    intro:
      "Tell us about your restaurant. We will walk you through Plate Vista and what it would take to set it up for your tables and menu.",
    action: "Ask for a demo",
  },
};
