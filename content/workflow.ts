/*
 * The restaurant example in the Software section: one phone order, today and with a tool we built.
 * Sample data only. It illustrates the kind of work, it is not a client case study (PRODUCT.md).
 */

export type WorkflowStep = { text: string; manual: boolean };

/** one line in the ticket's status timeline */
export type TicketEvent = { text: string; state: "done" | "active" | "next" };

export type Ticket = {
  heading: string;
  items: string;
  allergy: { text: string; flagged: boolean };
  status: { kind: "timeline"; events: readonly TicketEvent[] } | { kind: "unknown"; text: string };
};

export type Flow = { label: string; steps: readonly WorkflowStep[]; ticket: Ticket };

export type FlowKey = "today" | "built";

export const flowOrder: readonly FlowKey[] = ["today", "built"];

export const flows: Record<FlowKey, Flow> = {
  today: {
    label: "Today",
    steps: [
      { text: "A guest phones in an order during the dinner rush", manual: true },
      { text: "Someone writes it down on paper", manual: true },
      { text: "The ticket is walked to the kitchen", manual: true },
      { text: "The kitchen has an allergy question, so staff call the guest back", manual: true },
      { text: "The guest calls again to ask if it's ready", manual: true },
      { text: "After closing, the orders get typed into a spreadsheet", manual: true },
    ],
    ticket: {
      heading: "Order: paper slip",
      items: "2 pasta, salad? (hard to read)",
      allergy: { text: "Unknown. Call the guest back.", flagged: true },
      status: { kind: "unknown", text: "Ask the kitchen." },
    },
  },
  built: {
    label: "With your own tool",
    steps: [
      { text: "The guest orders on your website, with allergies asked up front", manual: false },
      { text: "The order appears on the kitchen screen", manual: false },
      { text: "The guest gets a text when it's ready", manual: false },
      { text: "Sales go straight into your reports", manual: false },
    ],
    ticket: {
      heading: "Order 0214 · Pickup 19:55",
      items: "2× Pasta al limone, 1× Insalata mista",
      allergy: { text: "Tree nuts. Asked at checkout.", flagged: false },
      status: {
        kind: "timeline",
        events: [
          { text: "Received 19:42", state: "done" },
          { text: "In kitchen 19:44", state: "active" },
          { text: "Ready: guest gets a text", state: "next" },
        ],
      },
    },
  },
};
