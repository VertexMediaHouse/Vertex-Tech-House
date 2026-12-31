import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionWrap } from "./ServiceVisuals";

/*
 * RaaS page, "Replace the sprawl": the tools a business pays for, grouped under the RaaS module
 * that takes over their job. Tick what you use; the receipt on the right adds up the yearly bill
 * RaaS removes. Tools RaaS works with (and you keep) sit in one line underneath.
 * Favicons: public/assets/tools/.
 */

type Tool = {
  name: string;
  job: string;
  icon: string;
  /** the published plan the price comes from */
  plan: string;
  /** ₹ per month for the account, `free` users included */
  flat: number;
  /** ₹ per month for each user past `free` */
  seat: number;
  free: number;
  /** share of the team that needs a login */
  share: number;
};

// ponytail: fixed rate, not live; bump it if the rupee moves much.
export const USD = 88;

const t = (
  name: string,
  job: string,
  icon: string,
  plan: string,
  flat: number,
  seat = 0,
  free = 0,
  share = 0,
): Tool => ({ name, job, icon, plan, flat, seat, free, share });

// Published list prices, checked on each vendor's pricing page in Dec 2026, before GST.
// Usage (WhatsApp message fees, call minutes) is left out. Keka, HubSpot and Zoho CRM
// don't publish a readable price, so they're not listed.
const GROUPS: { module: string; line: string; tools: Tool[] }[] = [
  {
    module: "Marketing",
    line: "WhatsApp, Google and social leads, answered by AI",
    tools: [
      t("WATI", "WhatsApp inbox", "wati.io.png", "Growth, billed quarterly", 2699),
      t("Interakt", "Broadcasts", "interakt.png", "Growth", 2799),
    ],
  },
  {
    module: "Sales CRM",
    line: "Every lead, deal and follow-up",
    tools: [
      t("Freshsales", "Pipeline", "freshsales.png", "Growth, billed yearly", 0, 9 * USD, 0, 0.5),
      t("Apollo", "Sequences", "apollo.io.png", "Basic", 0, 49 * USD, 0, 0.25),
      t("Calendly", "Bookings", "calendly.com.jpg", "Standard", 0, 10 * USD, 0, 0.25),
    ],
  },
  {
    module: "Accounts & stock",
    line: "GST books, godowns and orders",
    tools: [
      t(
        "Zoho Books",
        "GST invoices",
        "zoho-books.png",
        "Standard, billed yearly",
        749,
        150,
        3,
        0.15,
      ),
      t("Odoo", "Orders", "odoo.png", "Standard, billed yearly", 0, 580, 0, 0.25),
      t("Zoho Inventory", "Stock & POs", "zoho.com.png", "Standard, billed yearly", 999),
    ],
  },
  {
    module: "Team & support",
    line: "People, tasks and tickets",
    tools: [
      t("Zoho Payroll", "Payroll", "zoho.com.png", "Standard, billed yearly", 1000, 40, 25, 1),
      t("Asana", "Tasks", "asana.com.png", "Starter, billed yearly", 0, 10.99 * USD, 0, 0.5),
      t("Freshdesk", "Tickets", "freshdesk.png", "Growth, billed yearly", 0, 19 * USD, 0, 0.25),
    ],
  },
  {
    module: "Dashboard & Ask RaaS",
    line: "One screen, and answers from live data",
    tools: [
      t("Google Sheets", "Trackers", "sheets.google.com.png", "Free", 0),
      t("ChatGPT", "AI assistant", "chatgpt.com.png", "Business, billed yearly", 0, 1800, 0, 0.25),
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.tools);

const KEEP: [name: string, icon: string][] = [
  ["WhatsApp", "whatsapp.png"],
  ["Gmail", "gmail.png"],
  ["Outlook", "outlook.jpg"],
  ["Google Business", "google-business.png"],
  ["Google Ads", "google-ads.png"],
  ["Instagram", "instagram.png"],
  ["Facebook", "facebook.png"],
  ["TallyPrime", "tallysolutions.com.png"],
  ["ElevenLabs", "elevenlabs.png"],
];

const DEFAULT = [
  "WATI",
  "Freshsales",
  "Apollo",
  "Google Sheets",
  "Zoho Books",
  "Zoho Payroll",
  "Calendly",
  "Asana",
];

const seats = (x: Tool, team: number) => Math.max(1, Math.ceil(team * x.share));
const yearly = (x: Tool, team: number) =>
  12 * (x.flat + x.seat * Math.max(0, seats(x, team) - x.free));

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const money = (n: number) => inr.format(Math.round(n));
const src = (icon: string) => `/assets/tools/${icon}`;

const muted = "text-neutral-500 dark:text-neutral-400";
const strong = "text-neutral-950 dark:text-white";
const hair = "border-black/10 dark:border-white/10";

function Count({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduce) {
      from.current = value;
      setShown(value);
      return;
    }
    const c = animate(from.current, value, {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setShown,
    });
    from.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return <span className="tabular-nums">{money(shown)}</span>;
}

export function RaasReplace() {
  const [picked, setPicked] = useState<string[]>(DEFAULT);
  const [team, setTeam] = useState(12);

  const chosen = ALL.filter((x) => picked.includes(x.name));
  const total = chosen.reduce((s, x) => s + yearly(x, team), 0);
  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));
  const setTeamSafe = (n: number) => setTeam(Math.min(200, Math.max(1, n)));

  return (
    <SectionWrap
      id="savings"
      tone="white"
      title={
        <>
          {ALL.length} apps in. <span className="text-[#ff4d31]">One bill out.</span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* what RaaS replaces, module by module */}
        <div className="lg:col-span-8">
          <div className={cn("flex items-baseline justify-between border-b pb-2", hair)}>
            <span className={cn("text-sm font-semibold", strong)}>Tick what you pay for today</span>
            <span className="text-sm font-semibold text-[#ff4d31] lg:hidden">
              You keep <Count value={total} />
              /yr
            </span>
            <button
              type="button"
              onClick={() => setPicked(picked.length === ALL.length ? [] : ALL.map((x) => x.name))}
              className={cn("text-sm hover:text-[#ff4d31] max-lg:hidden", muted)}
            >
              {picked.length === ALL.length ? "Clear all" : "Tick all"}
            </button>
          </div>

          <ul>
            {GROUPS.map((g) => {
              const saved = g.tools
                .filter((x) => picked.includes(x.name))
                .reduce((s, x) => s + yearly(x, team), 0);
              return (
                <li
                  key={g.module}
                  className={cn(
                    "grid gap-2 border-b py-3 md:grid-cols-[170px_1fr] md:items-center md:gap-4",
                    hair,
                  )}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <img src="/assets/imgs/favicon.svg" alt="" className="h-3.5 w-3.5" />
                      <span className={cn("text-sm font-semibold", strong)}>{g.module}</span>
                    </div>
                    <p
                      className={cn(
                        "mt-0.5 text-xs tabular-nums",
                        saved ? "font-semibold text-[#ff4d31]" : muted,
                      )}
                    >
                      {saved ? `replaces ${money(saved)}/yr` : g.line}
                    </p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                    {g.tools.map((x) => {
                      const on = picked.includes(x.name);
                      const cost = yearly(x, team);
                      return (
                        <button
                          key={x.name}
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          onClick={() => toggle(x.name)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-left transition-colors",
                            on
                              ? "border-[#ff4d31]/50 bg-[#ff4d31]/[0.05] dark:bg-[#ff4d31]/[0.08]"
                              : cn(hair, "hover:border-black/25 dark:hover:border-white/25"),
                          )}
                        >
                          <span className="relative shrink-0">
                            <img
                              src={src(x.icon)}
                              alt=""
                              className={cn(
                                "h-6 w-6 rounded-md transition",
                                !on && "opacity-60 grayscale",
                              )}
                            />
                            {on && (
                              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff4d31] text-white ring-2 ring-white dark:ring-[#111113]">
                                <Check className="h-2 w-2" strokeWidth={4} />
                              </span>
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              title={`${x.job} · ${x.plan}${x.seat ? ` · ${seats(x, team)} users` : ""}`}
                              className={cn("block truncate text-[13px] font-semibold", strong)}
                            >
                              {x.name}
                            </span>
                            <span className={cn("block truncate text-[11px] tabular-nums", muted)}>
                              {cost ? `${money(cost)}/yr` : "free, costs hours"}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className={cn("font-semibold", strong)}>Keeps working with</span>
            {KEEP.map(([name, icon]) => (
              <span key={name} className={cn("inline-flex items-center gap-1.5", muted)}>
                <img src={src(icon)} alt="" className="h-3.5 w-3.5 rounded-sm" />
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* the receipt */}
        <aside
          className={cn(
            "rounded-2xl border bg-white p-4 font-mono text-[11px] lg:sticky lg:top-28 lg:col-span-4 dark:bg-[#111113]",
            hair,
          )}
        >
          <div className="flex items-center justify-between">
            <span className={cn("font-sans text-sm font-semibold", strong)}>Yearly tool bill</span>
            <span className="flex -space-x-1.5">
              {chosen.slice(0, 6).map((x) => (
                <img
                  key={x.name}
                  src={src(x.icon)}
                  alt=""
                  className="h-5 w-5 rounded-full bg-white ring-2 ring-white dark:ring-[#111113]"
                />
              ))}
              {chosen.length > 6 && (
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-[9px] ring-2 ring-white dark:bg-neutral-800 dark:ring-[#111113]",
                    muted,
                  )}
                >
                  +{chosen.length - 6}
                </span>
              )}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between font-sans text-xs">
            <span className={muted}>Team size</span>
            <span className={cn("flex items-center rounded-lg border", hair)}>
              <button
                type="button"
                aria-label="Smaller team"
                onClick={() => setTeamSafe(team - 1)}
                className={cn("px-2 py-1 hover:text-[#ff4d31]", muted)}
              >
                <Minus className="h-3 w-3" />
              </button>
              <input
                type="number"
                aria-label="Team size"
                value={team}
                min={1}
                max={200}
                onChange={(e) => setTeamSafe(Number(e.target.value) || 1)}
                className={cn(
                  "w-10 bg-transparent text-center text-xs font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none",
                  strong,
                )}
              />
              <button
                type="button"
                aria-label="Bigger team"
                onClick={() => setTeamSafe(team + 1)}
                className={cn("px-2 py-1 hover:text-[#ff4d31]", muted)}
              >
                <Plus className="h-3 w-3" />
              </button>
            </span>
          </div>

          <ul className="mt-3 max-h-36 space-y-1 overflow-y-auto border-t border-dashed border-black/20 pt-3 dark:border-white/20">
            {chosen.length === 0 && <li className={muted}>Tick a tool to add it here.</li>}
            {chosen.map((x) => (
              <li key={x.name} className="flex items-baseline gap-2">
                <span className="truncate text-neutral-700 uppercase dark:text-neutral-300">
                  {x.name}
                </span>
                <span className="min-w-4 flex-1 border-b border-dotted border-black/25 dark:border-white/25" />
                <span className={cn("tabular-nums", strong)}>
                  {yearly(x, team) ? money(yearly(x, team)) : "—"}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 space-y-1 border-t border-dashed border-black/20 pt-3 dark:border-white/20">
            <div className="flex justify-between">
              <span className={muted}>TODAY</span>
              <span className="text-neutral-400 tabular-nums line-through decoration-[#ff4d31] dark:text-neutral-500">
                {money(total)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={muted}>THESE TOOLS ON RAAS</span>
              <span className={strong}>₹0</span>
            </div>
            <div className="flex justify-between">
              <span className={muted}>LOGINS</span>
              <span className={strong}>{chosen.length} → 1</span>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-[#ff4d31] px-4 py-3 font-sans text-white">
            <div className="text-xs font-medium text-white/80">You keep, every year</div>
            <div className="text-2xl font-extrabold tracking-tight">
              <Count value={total} />
            </div>
          </div>

          <p className={cn("mt-2 font-sans text-[10px] leading-snug", muted)}>
            Published list prices (Dec 2026) for a team of {team}; hover a tool for its plan. Dollar
            plans at ₹{USD}/$. Excludes GST and usage like WhatsApp message fees. RaaS is a
            subscription plus a fee per result, quoted separately.
          </p>
        </aside>
      </div>
    </SectionWrap>
  );
}
