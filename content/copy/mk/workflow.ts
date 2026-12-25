// STAND-IN: English text until the Macedonian translation is written (issue #11). Remove this line once it is.
import type { WorkflowCopy } from "@/content/copy/types";

/* Sample data only. It illustrates the kind of work, it is not a client case study (PRODUCT.md). */
export const workflow: WorkflowCopy = {
  caption: "One phone order at a restaurant",
  tag: "Example workflow",
  compare: "Compare workflows",
  flows: {
    today: {
      label: "Today",
      steps: [
        "A guest phones in an order during the dinner rush",
        "Someone writes it down on paper",
        "The ticket is walked to the kitchen",
        "The kitchen has an allergy question, so staff call the guest back",
        "The guest calls again to ask if it's ready",
        "After closing, the orders get typed into a spreadsheet",
      ],
      ticket: {
        heading: "Order: paper slip",
        items: "2 pasta, salad? (hard to read)",
        allergy: "Unknown. Call the guest back.",
        status: "Ask the kitchen.",
      },
    },
    built: {
      label: "With your own tool",
      steps: [
        "The guest orders on your website, with allergies asked up front",
        "The order appears on the kitchen screen",
        "The guest gets a text when it's ready",
        "Sales go straight into your reports",
      ],
      ticket: {
        heading: "Order 0214 · Pickup 19:55",
        items: "2× Pasta al limone, 1× Insalata mista",
        allergy: "Tree nuts. Asked at checkout.",
        status: ["Received 19:42", "In kitchen 19:44", "Ready: guest gets a text"],
      },
    },
  },
  byHand: "(done by hand)",
  automatic: "(automatic)",
  counter: {
    label: "Steps done by hand",
    total: "of {total}",
    announcement: "{count} of {total} steps are done by hand",
  },
  ticket: {
    label: "The order as the kitchen sees it",
    sample: "Sample",
    items: "Items",
    allergy: "Allergy",
    status: "Status",
  },
};
