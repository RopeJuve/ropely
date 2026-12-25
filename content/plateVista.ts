import { plateVistaDetails, type PlateVistaShot, type Screenshot } from "@/content/products";

/** who is holding the screen */
export type PlateVistaRole = "owner" | "guest" | "staff";

export type FlowStepKey = "print" | "scan" | "order" | "board" | "floor" | "bill";

export type FlowStep = {
  key: FlowStepKey;
  who: PlateVistaRole;
  shots: readonly PlateVistaShot[];
  /** a close-up of the phone screen in `shots`; decorative, because the screen already describes it */
  detail?: Screenshot;
};

/** one order, followed from the printed QR code to the guest's bill */
export const plateVistaFlow: readonly FlowStep[] = [
  { key: "print", who: "owner", shots: ["adminQr"] },
  { key: "scan", who: "guest", shots: ["guestMenu"], detail: plateVistaDetails.guestMenu },
  { key: "order", who: "guest", shots: ["guestCart"], detail: plateVistaDetails.guestCart },
  { key: "board", who: "staff", shots: ["boardRail", "boardRailMobile"] },
  { key: "floor", who: "staff", shots: ["boardFloor", "boardTicket"] },
  { key: "bill", who: "guest", shots: ["guestBill"], detail: plateVistaDetails.guestBill },
];
