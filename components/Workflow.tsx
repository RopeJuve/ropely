"use client";

import { useId, useRef, useState } from "react";

import type { WorkflowCopy } from "@/content/copy/types";
import { flowOrder, ticketEventStates, type FlowKey, type TicketEventState } from "@/content/workflow";
import { trackRange, useTrackProgress } from "@/hooks/useTrackProgress";
import { cssVars } from "@/lib/cssVars";
import { cx } from "@/lib/cx";
import { fill } from "@/lib/fill";
import { stepsRemoved } from "@/lib/workflowProgress";

/* The strand: steps hang off one line. Broken when work is passed by hand, continuous when the tool carries it. */
const connector = {
  base: cx(
    "not-last:before:absolute not-last:before:top-5.5 not-last:before:left-2.25 not-last:before:w-0.5",
    "lg:not-last:before:top-1.5 lg:not-last:before:bottom-auto lg:not-last:before:left-5.5",
    "lg:not-last:before:h-0.5 lg:not-last:before:w-auto",
  ),
  broken: cx(
    "not-last:before:bottom-2 not-last:before:bg-[repeating-linear-gradient(to_bottom,var(--color-mist)_0_0.3125rem,transparent_0.3125rem_0.6875rem)]",
    "lg:not-last:before:-right-2 lg:not-last:before:bg-[repeating-linear-gradient(to_right,var(--color-mist)_0_0.3125rem,transparent_0.3125rem_0.6875rem)]",
  ),
  connected: cx(
    "not-last:before:-bottom-1.5 not-last:before:bg-lavender",
    "lg:not-last:before:-right-8.5 lg:not-last:before:left-2.5",
  ),
};

const label = "font-mono text-xs font-medium uppercase tracking-[0.08em] text-mist";
const statusDot =
  "relative pl-4.5 before:absolute before:left-0 before:top-[0.5em] before:size-2 before:rounded-full before:border-[1.5px]";
const statusDotState: Record<TicketEventState, string> = {
  done: "text-off-white before:border-mist before:bg-mist",
  active: "text-off-white before:border-cyan before:bg-cyan",
  next: "text-mist before:border-mist",
};

/*
 * One order, before and after. The switch changes it at any time. On large screens the demo also stays in place
 * while the visitor scrolls, and the manual steps leave one by one until the tool carries the order.
 */
export function Workflow({ copy }: { copy: WorkflowCopy }) {
  const { flows } = copy;
  // today every step is done by hand; with the tool none is
  const manualSteps = flows.today.steps.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const removed = useTrackProgress(trackRef, (progress) => stepsRemoved(progress, manualSteps));
  const [choice, setChoice] = useState<FlowKey>("today");
  // a press of the switch wins until the scroll it started has arrived
  const [pressed, setPressed] = useState(false);
  const groupId = useId();

  if (pressed && removed === (choice === "built" ? manualSteps : 0)) setPressed(false);
  const following = removed !== null && !pressed;

  // as soon as the first step goes, this is the visitor's own tool at work: the switch and the ticket say so
  const active = following ? (removed > 0 ? "built" : "today") : choice;
  const { ticket } = flows[active];

  // while steps are still leaving, the strand keeps the manual flow and strikes them out
  const built = following ? removed === manualSteps : choice === "built";
  const flowKey: FlowKey = built ? "built" : "today";
  const flow = flows[flowKey];
  const gone = following && !built ? removed : 0;
  const manualCount = built ? 0 : manualSteps - gone;

  const handleSwitch = (key: FlowKey) => {
    setChoice(key);
    setPressed(true);
    const range = trackRange(trackRef.current);
    if (range) window.scrollTo({ top: key === "built" ? range.to : range.from, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className="workflow-track">
      <div>
        <figure className="border-t border-rule-dark pt-8" aria-labelledby={`${groupId}-caption`}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
            <figcaption
              id={`${groupId}-caption`}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-xl/[1.33] font-semibold"
            >
              {copy.caption}
              <span className={cx(label, "leading-[1.3]")}>{copy.tag}</span>
            </figcaption>

            <div
              className="inline-flex rounded-sm border border-rule-dark bg-charcoal p-1"
              role="group"
              aria-label={copy.compare}
            >
              {flowOrder.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="min-h-11 rounded px-4.5 text-[0.9375rem] leading-none font-semibold text-mist transition-colors hover:text-off-white aria-pressed:bg-off-white aria-pressed:text-charcoal"
                  aria-pressed={active === key}
                  onClick={() => handleSwitch(key)}
                >
                  {flows[key].label}
                </button>
              ))}
            </div>
          </div>

          <ol
            key={flowKey}
            className="relative grid lg:grid-cols-[repeat(var(--count),minmax(0,1fr))] lg:gap-x-6"
            style={cssVars({ "--count": flow.steps.length })}
          >
            {flow.steps.map((step, i) => (
              <li
                key={step}
                className={cx(
                  "relative grid animate-step-in grid-cols-[1.25rem_1fr] content-start gap-4 pb-7 [animation-delay:calc(var(--i)*70ms)] motion-reduce:animate-none lg:grid-cols-1 lg:gap-5 lg:pb-0",
                  connector.base,
                  built || i < gone ? connector.connected : connector.broken,
                )}
                style={cssVars({ "--i": i })}
              >
                <span
                  className={cx(
                    "relative z-1 mx-[3px] mt-1 size-3.5 rounded-full transition-colors lg:m-0",
                    !built && i >= gone ? "border-2 border-mist bg-charcoal" : "bg-lavender",
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cx(
                    "max-w-[30ch] text-[1.0625rem]/[1.45] transition-colors",
                    i < gone ? "text-mist line-through decoration-1" : "text-off-white",
                  )}
                >
                  {step}
                </span>
                {/* the order moves along the finished strand by itself */}
                {built && i < flow.steps.length - 1 && (
                  <span className="absolute top-0 left-3.5 hidden h-3.5 w-full lg:block" aria-hidden="true">
                    <span className="absolute inset-0 carry motion-reduce:hidden">
                      <span className="absolute top-0.75 left-0 size-2 rounded-full bg-off-white" />
                    </span>
                  </span>
                )}
                <span className="sr-only">{built ? copy.automatic : copy.byHand}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-8 border-t border-rule-dark pt-6 lg:mt-12 lg:grid-cols-[1fr_minmax(0,36rem)] lg:items-end">
            <div>
              <p className={cx(label, "leading-[1.3]")}>{copy.counter.label}</p>
              <p className="mt-4 flex items-baseline gap-4 font-display font-bold text-off-white tabular-nums">
                <span
                  key={manualCount}
                  className="animate-tick text-[clamp(7rem,min(4rem+13vw,30svh),17rem)] leading-[0.78] tracking-[-0.06em] motion-reduce:animate-none"
                >
                  {manualCount}
                </span>
                <span className="font-mono text-base leading-none font-medium tracking-normal text-mist">
                  {fill(copy.counter.total, { total: flow.steps.length })}
                </span>
              </p>
              {/* announced after a press of the switch, not while scrolling */}
              <p className="sr-only" role="status">
                {pressed || removed === null
                  ? fill(copy.counter.announcement, { count: manualCount, total: flow.steps.length })
                  : ""}
              </p>
            </div>

            {/* The ticket: the tool's own output, set in mono because it is data */}
            <div
              key={`ticket-${active}`}
              className="animate-step-in rounded-md bg-graphite px-6 pt-5 pb-6 font-mono text-sm/normal font-medium text-off-white tabular-nums motion-reduce:animate-none lg:min-h-56 lg:px-8 lg:pt-7 lg:pb-8 lg:text-base/normal"
              role="group"
              aria-label={copy.ticket.label}
            >
              <div className="mb-3.5 flex justify-between gap-4 border-b border-dashed border-rule-input pb-3.5">
                <span>{ticket.heading}</span>
                <span className="text-xs tracking-[0.08em] text-mist uppercase">{copy.ticket.sample}</span>
              </div>
              <dl className="grid gap-3 [&_dt]:pt-0.5 [&_dt]:text-xs [&_dt]:tracking-[0.06em] [&_dt]:text-mist [&_dt]:uppercase [&>div]:grid [&>div]:grid-cols-[9ch_1fr] [&>div]:gap-3">
                <div>
                  <dt>{copy.ticket.items}</dt>
                  <dd>{ticket.items}</dd>
                </div>
                <div>
                  <dt>{copy.ticket.allergy}</dt>
                  <dd className={active === "today" ? "text-lavender" : undefined}>{ticket.allergy}</dd>
                </div>
                <div>
                  <dt>{copy.ticket.status}</dt>
                  <dd>
                    {active === "built" ? (
                      <ol className="grid gap-1.5">
                        {ticketEventStates.map((state, i) => (
                          <li key={state} className={cx(statusDot, statusDotState[state])}>
                            {flows.built.ticket.status[i]}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <span className="text-lavender">{flows.today.ticket.status}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </figure>
      </div>
    </div>
  );
}
