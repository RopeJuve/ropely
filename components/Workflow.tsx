"use client";

import { useId, useState } from "react";

import { cssVars } from "@/lib/cssVars";
import { cx } from "@/lib/cx";

type Step = { text: string; manual: boolean };

const flows: Record<"today" | "built", { label: string; steps: Step[] }> = {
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
  },
  built: {
    label: "With your own tool",
    steps: [
      { text: "The guest orders on your website, with allergies asked up front", manual: false },
      { text: "The order appears on the kitchen screen", manual: false },
      { text: "The guest gets a text when it's ready", manual: false },
      { text: "Sales go straight into your reports", manual: false },
    ],
  },
};

type FlowKey = keyof typeof flows;

/* The strand: steps hang off one line. Broken when work is passed by hand, continuous when the tool carries it. */
const connector = {
  base: cx(
    "not-last:before:absolute not-last:before:top-[22px] not-last:before:left-[9px] not-last:before:w-0.5",
    "min-[960px]:not-last:before:top-1.5 min-[960px]:not-last:before:bottom-auto min-[960px]:not-last:before:left-[22px]",
    "min-[960px]:not-last:before:h-0.5 min-[960px]:not-last:before:w-auto",
  ),
  broken: cx(
    "not-last:before:bottom-2 not-last:before:bg-[repeating-linear-gradient(to_bottom,var(--color-mist)_0_5px,transparent_5px_11px)]",
    "min-[960px]:not-last:before:-right-2 min-[960px]:not-last:before:bg-[repeating-linear-gradient(to_right,var(--color-mist)_0_5px,transparent_5px_11px)]",
  ),
  connected: cx(
    "not-last:before:-bottom-1.5 not-last:before:bg-lavender",
    "min-[960px]:not-last:before:-right-[34px] min-[960px]:not-last:before:left-2.5",
  ),
};

const label = "font-mono text-xs font-medium uppercase tracking-[0.08em] text-mist";
const statusDot =
  "relative pl-[18px] before:absolute before:left-0 before:top-[0.5em] before:size-2 before:rounded-full before:border-[1.5px]";

export function Workflow() {
  const [active, setActive] = useState<FlowKey>("today");
  const groupId = useId();
  const flow = flows[active];
  const built = active === "built";
  const manualCount = flow.steps.filter((s) => s.manual).length;

  return (
    <figure className="border-t border-rule-dark pt-8" aria-labelledby={`${groupId}-caption`}>
      <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
        <figcaption
          id={`${groupId}-caption`}
          className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-xl/[1.33] font-semibold"
        >
          One phone order at a restaurant
          <span className={cx(label, "leading-[1.3]")}>Example workflow</span>
        </figcaption>

        <div
          className="inline-flex rounded-sm border border-rule-dark bg-charcoal p-1"
          role="group"
          aria-label="Compare workflows"
        >
          {(Object.keys(flows) as FlowKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className="min-h-11 rounded px-[18px] text-[0.9375rem] leading-none font-semibold text-mist transition-colors hover:text-off-white aria-pressed:bg-off-white aria-pressed:text-charcoal"
              aria-pressed={active === key}
              onClick={() => setActive(key)}
            >
              {flows[key].label}
            </button>
          ))}
        </div>
      </div>

      <ol
        key={active}
        className="relative grid min-[960px]:grid-cols-[repeat(var(--count),minmax(0,1fr))] min-[960px]:gap-x-6"
        style={cssVars({ "--count": flow.steps.length })}
      >
        {flow.steps.map((step, i) => (
          <li
            key={step.text}
            className={cx(
              "relative grid animate-step-in grid-cols-[20px_1fr] gap-4 pb-7 [animation-delay:calc(var(--i)*70ms)] motion-reduce:animate-none min-[960px]:grid-cols-1 min-[960px]:gap-5 min-[960px]:pb-0",
              connector.base,
              built ? connector.connected : connector.broken,
            )}
            style={cssVars({ "--i": i })}
          >
            <span
              className={cx(
                "relative z-1 mx-[3px] mt-1 size-3.5 rounded-full min-[960px]:m-0",
                step.manual ? "border-2 border-mist bg-charcoal" : "bg-lavender",
              )}
              aria-hidden="true"
            />
            <span className="max-w-[30ch] text-[1.0625rem]/[1.45] text-off-white">{step.text}</span>
            <span className="sr-only">{step.manual ? "(done by hand)" : "(automatic)"}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 border-t border-rule-dark pt-6 min-[960px]:mt-14 min-[960px]:grid-cols-[1fr_minmax(0,520px)] min-[960px]:items-start">
        <p className="flex items-baseline gap-3" aria-live="polite">
          <span className={cx(label, "leading-[1.3]")}>Steps done by hand</span>
          <span className="font-display text-[2rem] leading-none font-bold text-off-white tabular-nums">
            {manualCount}
          </span>
          <span className="font-mono text-[0.8125rem] leading-none font-medium text-mist">of {flow.steps.length}</span>
        </p>

        {/* The ticket: the tool's own output, set in mono because it is data */}
        <div
          key={`ticket-${active}`}
          className="animate-step-in rounded-md bg-graphite px-6 pt-5 pb-6 font-mono text-sm/normal font-medium text-off-white tabular-nums motion-reduce:animate-none"
          role="group"
          aria-label="The order as the kitchen sees it"
        >
          <div className="mb-3.5 flex justify-between gap-4 border-b border-dashed border-rule-input pb-3.5">
            <span>{built ? "Order 0214 · Pickup 19:55" : "Order: paper slip"}</span>
            <span className="text-xs tracking-[0.08em] text-mist uppercase">Sample</span>
          </div>
          <dl className="grid gap-3 [&_dt]:pt-0.5 [&_dt]:text-xs [&_dt]:tracking-[0.06em] [&_dt]:text-mist [&_dt]:uppercase [&>div]:grid [&>div]:grid-cols-[9ch_1fr] [&>div]:gap-3">
            <div>
              <dt>Items</dt>
              <dd>{built ? "2× Pasta al limone, 1× Insalata mista" : "2 pasta, salad? (hard to read)"}</dd>
            </div>
            <div>
              <dt>Allergy</dt>
              <dd className={built ? undefined : "text-lavender"}>
                {built ? "Tree nuts. Asked at checkout." : "Unknown. Call the guest back."}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {built ? (
                  <ol className="grid gap-1.5">
                    <li className={cx(statusDot, "text-off-white before:border-mist before:bg-mist")}>
                      Received 19:42
                    </li>
                    <li className={cx(statusDot, "text-off-white before:border-cyan before:bg-cyan")}>
                      In kitchen 19:44
                    </li>
                    <li className={cx(statusDot, "text-mist before:border-mist")}>Ready: guest gets a text</li>
                  </ol>
                ) : (
                  <span className="text-lavender">Ask the kitchen.</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </figure>
  );
}
