import { useState } from "react";
import type * as React from "react";
import {
  BarChart3,
  Box,
  Calendar,
  Check,
  CheckSquare,
  FileText,
  Headphones,
  LayoutGrid,
  Mail,
  MessageCircle,
  MessagesSquare,
  Star,
  Target,
  Users,
  Wallet,
  Zap,
  Filter,
  LifeBuoy,
} from "lucide-react";
import { calTrigger } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { USD } from "@/components/services/RaasReplace";
import { h2, lede, lightBand, useCountUp } from "./ui";

/*
 * "How many tools are you paying for?": tick the subscriptions you pay for, set team size, build
 * budget and hosting, and compare three years of subscriptions with owning one system.
 */

// TODO(content): re-check these list prices and plan names on each vendor's pricing page before launch.
type Tool = [name: string, usd: number, perPerson: boolean, plan: string, icon: React.ElementType];
const tools: Tool[] = [
  ["HubSpot", 90, true, "Sales Hub Professional", Target],
  ["Salesforce", 25, true, "Starter Suite", Users],
  ["Zoho CRM", 14, true, "Standard", Star],
  ["Pipedrive", 14, true, "Essential", Filter],
  ["Slack", 7.25, true, "Pro", MessagesSquare],
  ["Asana", 10.99, true, "Starter", CheckSquare],
  ["monday.com", 12, true, "Standard", LayoutGrid],
  ["Notion", 10, true, "Plus", FileText],
  ["Calendly", 10, true, "Standard", Calendar],
  ["Zendesk", 55, true, "Suite Team", Headphones],
  ["Intercom", 29, true, "Essential", MessageCircle],
  ["Freshdesk", 19, true, "Growth", LifeBuoy],
  ["Odoo", 31.1, true, "Custom", BarChart3],
  ["Zoho Inventory", 29, false, "Standard", Box],
  ["QuickBooks", 140, false, "Plus", Wallet],
  ["Mailchimp", 60, false, "Standard", Mail],
  ["Zapier", 19.99, false, "Professional", Zap],
  ["Wati", 59, false, "Growth", MessageCircle],
];

const START = ["HubSpot", "Slack", "Asana", "QuickBooks", "Mailchimp", "Zapier"];
const YEARS = 3;

export function Savings() {
  const [picked, setPicked] = useState(START);
  const [inr, setInr] = useState(false);
  const [people, setPeople] = useState(10);
  const [budget, setBudget] = useState(8000);
  const [hosting, setHosting] = useState(150);

  const fmt = (usd: number) =>
    inr
      ? "₹" + Math.round(usd * USD).toLocaleString("en-IN")
      : "$" + Math.round(usd).toLocaleString("en-US");
  const price = (usd: number) =>
    inr ? "₹" + Math.round(usd * USD).toLocaleString("en-IN") : "$" + usd;

  const chosen = tools.filter((t) => picked.includes(t[0]));
  const monthly = chosen.reduce((s, [, usd, per]) => s + (per ? usd * people : usd), 0);
  const subs = monthly * 12 * YEARS;
  const own = budget + hosting * 12 * YEARS;
  const keep = subs - own;
  const payback = monthly > hosting ? Math.ceil(budget / (monthly - hosting)) : null;
  const max = Math.max(subs, own, 1);
  // the shown numbers ease to each new total instead of jumping
  const keepShown = useCountUp(Math.max(0, keep));
  const subsShown = useCountUp(subs);
  const ownShown = useCountUp(own);
  const monthlyShown = useCountUp(monthly);

  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  return (
    <section id="savings" className={cn(lightBand, "scroll-mt-16")}>
      <div className="mx-auto max-w-7xl">
        <h2 className={h2}>How many tools are you paying for?</h2>
        <p className={lede}>
          Tap the ones your team uses. We'll add up the monthly bill and compare it with owning one
          system.
        </p>

        <div
          role="group"
          aria-label="Currency"
          className="mx-auto mt-8 flex w-fit rounded-full bg-neutral-100 p-1 dark:bg-white/5"
        >
          {[
            ["USD $", false],
            ["INR ₹", true],
          ].map(([l, v]) => (
            <button
              key={String(l)}
              type="button"
              aria-pressed={inr === v}
              onClick={() => setInr(v as boolean)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold text-neutral-500 transition-colors dark:text-neutral-400",
                inr === v &&
                  "bg-white text-neutral-950 shadow-sm dark:bg-neutral-700 dark:text-white",
              )}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[2rem] bg-neutral-100 p-3 sm:p-4 dark:bg-neutral-800/60">
            <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:grid-cols-3">
              {tools.map(([name, usd, per, , Icon]) => {
                const on = picked.includes(name);
                return (
                  <li key={name}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(name)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-[background-color,color,box-shadow,scale] active:scale-[0.97]",
                        on
                          ? "bg-neutral-950 text-white shadow-lg shadow-black/20 dark:bg-white dark:text-neutral-950"
                          : "bg-white shadow-sm shadow-black/5 hover:bg-neutral-50 dark:bg-neutral-900 dark:hover:bg-neutral-900/70",
                      )}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white bg-gradient-to-b from-[#ff4d31]/5 to-[#ff4d31]/20 text-[#ff4d31] ring-1 ring-[#ff4d31]/15">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{name}</span>
                        <span
                          className={cn(
                            "block text-xs",
                            on ? "opacity-70" : "text-neutral-500 dark:text-neutral-400",
                          )}
                        >
                          {price(usd)} {per ? "per person" : "flat"}
                        </span>
                      </span>
                      {on && <Check className="h-4 w-4 shrink-0 text-[#ff4d31]" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 grid gap-5 px-2 pt-2 pb-1 sm:grid-cols-3">
              <Slider
                label="People who log in"
                value={people}
                min={1}
                max={200}
                step={1}
                onChange={setPeople}
                show={String(people)}
              />
              <Slider
                label="Build budget"
                value={budget}
                min={2000}
                max={60000}
                step={500}
                onChange={setBudget}
                show={fmt(budget)}
              />
              <Slider
                label="Hosting a month"
                value={hosting}
                min={20}
                max={1000}
                step={10}
                onChange={setHosting}
                show={fmt(hosting)}
              />
            </div>
          </div>

          <div className="dark flex flex-col rounded-[2rem] bg-black bg-[radial-gradient(ellipse_at_50%_115%,rgba(255,77,49,0.6),transparent_55%)] p-6 text-white sm:p-8">
            <p className="text-sm text-neutral-400">You keep over {YEARS} years</p>
            <p
              aria-live="polite"
              className="mt-1 text-5xl font-medium tracking-[-0.05em] tabular-nums sm:text-7xl"
            >
              {fmt(keepShown)}
            </p>
            <p className="mt-3 text-sm text-neutral-300">
              {chosen.length === 0
                ? "Tap the tools you pay for to see the numbers."
                : keep <= 0
                  ? "At this size your subscriptions cost less than a build. Keep them, and ask us what we'd connect."
                  : payback && payback <= 36
                    ? `The build pays for itself in about ${payback} month${payback === 1 ? "" : "s"}.`
                    : "The build pays for itself within three years."}
            </p>

            <dl className="mt-auto space-y-5 pt-10 text-sm">
              <div>
                <dt className="flex justify-between gap-4">
                  <span>
                    {chosen.length} tool{chosen.length === 1 ? "" : "s"}, {YEARS} years
                  </span>
                  <span className="font-semibold tabular-nums">{fmt(subsShown)}</span>
                </dt>
                <dd className="mt-2 h-4 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-[#ff4d31] to-[#ff4d31]/70 transition-[width] duration-500"
                    style={{ width: `${(subs / max) * 100}%` }}
                  />
                </dd>
              </div>
              <div>
                <dt className="flex justify-between gap-4">
                  <span>One system you own, {YEARS} years</span>
                  <span className="font-semibold tabular-nums">{fmt(ownShown)}</span>
                </dt>
                <dd className="mt-2 h-4 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-white transition-[width] duration-500"
                    style={{ width: `${(own / max) * 100}%` }}
                  />
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-neutral-400">
                <dt>Your tools cost now</dt>
                <dd className="font-semibold text-white tabular-nums">
                  {fmt(monthlyShown)} a month
                </dd>
              </div>
            </dl>
            <button
              type="button"
              className="mt-8 rounded-full bg-white py-3.5 text-[15px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
              {...calTrigger}
            >
              Get a quote for my system
            </button>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-neutral-500 dark:text-neutral-400">
          Tool prices are public list prices per month, assuming a seat for everyone who logs in.
          The build budget and hosting are yours to set and are not a quote. ₹{USD} to $1.
        </p>
        <details className="mx-auto mt-3 max-w-xl text-center text-sm text-neutral-500 dark:text-neutral-400">
          <summary className="cursor-pointer underline underline-offset-4">
            Which plans are these?
          </summary>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-left sm:grid-cols-3">
            {tools.map(([name, , , plan]) => (
              <li key={name}>
                <span className="font-medium text-neutral-800 dark:text-neutral-200">{name}</span>,{" "}
                {plan}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

function Slider({
  label,
  show,
  onChange,
  ...range
}: {
  label: string;
  show: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  const fill = ((range.value - range.min) / (range.max - range.min)) * 100;
  return (
    <label className="block text-sm">
      <span className="flex justify-between gap-2">
        <span className="text-neutral-600 dark:text-neutral-400">{label}</span>
        <span className="font-semibold tabular-nums">{show}</span>
      </span>
      <input
        type="range"
        {...range}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
        className="range mt-3 w-full"
      />
    </label>
  );
}
