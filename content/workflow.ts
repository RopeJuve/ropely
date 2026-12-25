/*
 * The restaurant example in the Software section: one phone order, today and with a tool we built.
 * Its words are in content/copy.
 */

export const flowOrder = ["today", "built"] as const;

export type FlowKey = (typeof flowOrder)[number];

/** where the order is in the ticket's status timeline, in the order the copy lists the events */
export const ticketEventStates = ["done", "active", "next"] as const;

export type TicketEventState = (typeof ticketEventStates)[number];
