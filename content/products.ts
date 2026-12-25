/** a capture of a real product screen, served from public/ */
export type Screenshot = {
  src: `/products/${string}.png`;
  width: number;
  height: number;
  alt: string;
};

export type Product = {
  name: string;
  /** one line on the card: what the product does for its user */
  pitch: string;
  href: `/products/${string}`;
  logo: `/products/${string}.svg`;
  /** the capture shown on the card */
  preview: Screenshot;
};

const plateVistaShot = (file: string, alt: string): Screenshot => {
  const mobile = file.startsWith("mobile-");
  return {
    src: `/products/plate-vista/${file}.png`,
    width: mobile ? 780 : 1440,
    height: mobile ? 1688 : 900,
    alt,
  };
};

/** part of a capture, cut to what the step is about and shown close to its real size */
const plateVistaCrop = (file: string, width: number, height: number, alt: string): Screenshot => ({
  src: `/products/plate-vista/${file}.png`,
  width,
  height,
  alt,
});

export const plateVistaShots = {
  adminQr: plateVistaCrop(
    "crop-admin-qr",
    625,
    480,
    "The admin dashboard's QR Codes page: eight table buttons with table 7 selected, and its printable card with the Plate Vista logo, a QR code and a large table number.",
  ),
  guestMenu: plateVistaShot(
    "mobile-guest-menu",
    "The guest menu on a phone at table 5: a search field, category chips, beers with prices and quantity steppers, one item marked sold out, and a View order bar with 2 items for 9,70 €.",
  ),
  guestCart: plateVistaCrop(
    "crop-guest-cart-sheet",
    780,
    876,
    "The guest's cart sheet: a lager and a pale ale with quantity controls and notes, a total of 9,70 € and an Order now button.",
  ),
  boardRail: plateVistaShot(
    "desktop-board-rail",
    "The staff order board as a rail of tickets in four columns: New, On the line, At the pass and Served. Each ticket shows the table, the time since ordering, the items and one action such as Accept, Start or Served.",
  ),
  boardRailMobile: plateVistaShot(
    "mobile-board-rail",
    "The same order board on a phone: the New column with tickets for tables 7 and 5, each with an Accept button.",
  ),
  boardFloor: plateVistaCrop(
    "crop-board-floor",
    712,
    172,
    "Tables 2 to 5 on the staff floor view: three are seated, each with one open order, the time since ordering and the running check; table 3 is free.",
  ),
  boardTicket: plateVistaCrop(
    "crop-board-ticket",
    408,
    320,
    "Table 4's ticket on the staff board: one order marked ready, and two items added by staff that are not sent yet.",
  ),
  guestMenuDetail: plateVistaCrop("crop-guest-menu", 748, 520, ""),
  guestCartDetail: plateVistaCrop("crop-guest-cart", 748, 284, ""),
  guestBillDetail: plateVistaCrop("crop-guest-bill", 720, 250, ""),
  guestBill: plateVistaCrop(
    "crop-guest-bill-sheet",
    780,
    688,
    "The guest's bill sheet: the placed order with a progress bar marked Pending, the items, buttons to edit or cancel, and the total.",
  ),
} as const;

/** Ropely's own products, listed in the software section; each one has its own page */
export const products: readonly Product[] = [
  {
    name: "Plate Vista",
    pitch:
      "Restaurant ordering that connects the guest's phone, the kitchen and bar, and the owner's dashboard in real time.",
    href: "/products/plate-vista",
    logo: "/products/plate-vista/logo.svg",
    preview: plateVistaShots.boardRail,
  },
];
