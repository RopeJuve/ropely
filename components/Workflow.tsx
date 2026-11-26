"use client";

import { useId, useState } from "react";

import { flowOrder, flows, type FlowKey, type TicketEvent } from "@/content/workflow";
import { cssVars } from "@/lib/cssVars";
import { cx } from "@/lib/cx";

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
const statusDotState: Record<TicketEvent["state"], string> = {
  done: "text-off-white before:border-mist before:bg-mist",
  active: "text-off-white before:border-cyan before:bg-cyan",
  next: "text-mist before:border-mist",
};

export function Workflow() {
  const [active, setActive] = useState<FlowKey>("today");
  const groupId = useId();
  const flow = flows[active];
  const { ticket } = flow;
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
          {flowOrder.map((key) => (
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
            <span>{ticket.heading}</span>
            <span className="text-xs tracking-[0.08em] text-mist uppercase">Sample</span>
          </div>
          <dl className="grid gap-3 [&_dt]:pt-0.5 [&_dt]:text-xs [&_dt]:tracking-[0.06em] [&_dt]:text-mist [&_dt]:uppercase [&>div]:grid [&>div]:grid-cols-[9ch_1fr] [&>div]:gap-3">
            <div>
              <dt>Items</dt>
              <dd>{ticket.items}</dd>
            </div>
            <div>
              <dt>Allergy</dt>
              <dd className={ticket.allergy.flagged ? "text-lavender" : undefined}>{ticket.allergy.text}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {ticket.status.kind === "timeline" ? (
                  <ol className="grid gap-1.5">
                    {ticket.status.events.map((event) => (
                      <li key={event.text} className={cx(statusDot, statusDotState[event.state])}>
                        {event.text}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <span className="text-lavender">{ticket.status.text}</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </figure>
  );
}
