import { plateVistaShots, type Screenshot } from "@/content/products";

export type FlowStep = {
  title: string;
  body: string;
  /** who is holding the screen at this step */
  who: "Owner" | "Guest" | "Staff";
  shots: readonly Screenshot[];
  /** a close-up of the phone screen in `shots`; decorative, because the screen already describes it */
  detail?: Screenshot;
};

/** one order, followed from the printed QR code to the guest's bill */
export const plateVistaFlow: readonly FlowStep[] = [
  {
    who: "Owner",
    title: "Print a code for every table",
    body: "The owner sets up the menu and the tables in the dashboard, then prints one QR card per table. A lost card can be replaced with a new code in one click.",
    shots: [plateVistaShots.adminQr],
  },
  {
    who: "Guest",
    title: "Scan and browse the menu",
    body: "The guest scans the card with their own phone. No app and no account: the menu opens in the browser, already knowing which table they sit at.",
    shots: [plateVistaShots.guestMenu],
    detail: plateVistaShots.guestMenuDetail,
  },
  {
    who: "Guest",
    title: "Order from the table",
    body: "Dishes go into a cart, with a note for the kitchen if needed. One tap on Order now sends it, without waiting to catch a waiter's eye.",
    shots: [plateVistaShots.guestCart],
    detail: plateVistaShots.guestCartDetail,
  },
  {
    who: "Staff",
    title: "The ticket lands on the board",
    body: "The order appears on the bar and kitchen board the moment it is placed. Each ticket moves along the rail, from New to On the line, At the pass and Served, with the oldest first. It works on a desktop, a tablet or a phone.",
    shots: [plateVistaShots.boardRail, plateVistaShots.boardRailMobile],
  },
  {
    who: "Staff",
    title: "Take orders at the table, too",
    body: "The floor shows which tables are seated and what each one owes. Staff can open a table and add an order for guests who would rather ask a person.",
    shots: [plateVistaShots.boardFloor, plateVistaShots.boardTicket],
  },
  {
    who: "Guest",
    title: "The bill follows along",
    body: "Every step staff take shows up on the guest's bill straight away, so they can see their order is being made. The total is always up to date.",
    shots: [plateVistaShots.guestBill],
    detail: plateVistaShots.guestBillDetail,
  },
];

export type Role = { term: string; description: string };

/** the three people Plate Vista connects */
export const plateVistaRoles: readonly Role[] = [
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
];
