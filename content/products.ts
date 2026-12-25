/** a capture of a real product screen, served from public/; its description is in content/copy */
export type Screenshot = {
  src: `/products/${string}.png`;
  width: number;
  height: number;
};

export type ProductKey = "plateVista";

export type Product = {
  key: ProductKey;
  /** a brand name, the same in every language */
  name: string;
  href: `/products/${string}`;
  logo: `/products/${string}.svg`;
  /** the capture shown on the card and at the top of the product's page */
  preview: PlateVistaShot;
};

const capture = (file: string, width: number, height: number): Screenshot => ({
  src: `/products/plate-vista/${file}.png`,
  width,
  height,
});

const desktopScreen = (file: string) => capture(file, 1440, 900);
const phoneScreen = (file: string) => capture(file, 780, 1688);

export type PlateVistaShot =
  "adminQr" | "guestMenu" | "guestCart" | "guestBill" | "boardRail" | "boardRailMobile" | "boardFloor" | "boardTicket";

/** whole screens, and parts of a screen cut to what the step is about and shown close to their real size */
export const plateVistaShots: Record<PlateVistaShot, Screenshot> = {
  adminQr: capture("crop-admin-qr", 625, 480),
  guestMenu: phoneScreen("mobile-guest-menu"),
  guestCart: capture("crop-guest-cart-sheet", 780, 876),
  guestBill: capture("crop-guest-bill-sheet", 780, 688),
  boardRail: desktopScreen("desktop-board-rail"),
  boardRailMobile: phoneScreen("mobile-board-rail"),
  boardFloor: capture("crop-board-floor", 712, 172),
  boardTicket: capture("crop-board-ticket", 408, 320),
};

/** close-ups of a phone screen; decorative, because the screen beside them is already described */
export const plateVistaDetails = {
  guestMenu: capture("crop-guest-menu", 748, 520),
  guestCart: capture("crop-guest-cart", 748, 284),
  guestBill: capture("crop-guest-bill", 720, 250),
} as const;

export const plateVista: Product = {
  key: "plateVista",
  name: "Plate Vista",
  href: "/products/plate-vista",
  logo: "/products/plate-vista/logo.svg",
  preview: "boardRail",
};

/** Ropely's own products, listed in the software section; each one has its own page */
export const products: readonly Product[] = [plateVista];
