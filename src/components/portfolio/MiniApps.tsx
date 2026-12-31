import { useEffect, useRef, useState } from "react";
import type * as React from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Building2,
  Check,
  Filter,
  Globe,
  LayoutGrid,
  Mail,
  MessageSquare,
  NotebookTabs,
  Database,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/Logo";
import { projectImage, type Project } from "./projects";

/*
 * Small "running" screens for the login-only builds on /portfolio. Client records are private, so
 * every figure here is sample data (the page says so). Each screen ticks only while it is on
 * screen, and sits still when the visitor prefers reduced motion.
 */

/** Short line under each app's name on the portfolio cards. */
export const appTagline: Record<string, string> = {
  selverra: "Meta ads lead CRM",
  "vertex-reality": "Real estate broker CRM",
  luxerefy: "Custom CRM",
  "vertex-os": "Agency ERP we run on",
  "effinanceforacc-mailer": "Email outreach dashboard",
};

/** Counts up every `ms` while the returned ref is on screen. */
function useTick(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms]);
  return [ref, tick] as const;
}

const pill =
  "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap sm:text-xs";
const green = "bg-green-100 text-green-800";

/** App window: dark sidebar with the Vertex mark, white panel with a title and an optional badge. */
function Window({
  title,
  badge,
  children,
  innerRef,
}: {
  title: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
}) {
  const icons = [Filter, Users, MessageSquare, NotebookTabs];
  return (
    <div
      ref={innerRef}
      className="absolute inset-x-[6%] top-[8%] bottom-0 flex overflow-hidden rounded-t-2xl bg-white text-neutral-950 shadow-[0_0_0_6px_rgba(255,255,255,0.18),0_30px_60px_-20px_rgba(0,0,0,0.6)]"
    >
      <div className="flex w-11 shrink-0 flex-col items-center gap-4 bg-neutral-950 pt-4 sm:w-14 sm:gap-5 sm:pt-5">
        <Logo className="h-4 w-4 sm:h-5 sm:w-5" />
        {icons.map((Icon, i) => (
          <Icon
            key={i}
            aria-hidden
            className={cn("h-4 w-4", i === 0 ? "text-[#ff4d31]" : "text-neutral-500")}
          />
        ))}
      </div>
      <div className="min-w-0 flex-1 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 pb-2.5 sm:pb-3.5">
          <p className="truncate text-sm font-semibold sm:text-lg">{title}</p>
          {badge}
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Selverra */

const campaigns: [name: string, who: string, base: number][] = [
  ["Wedding gifting", "Ahmedabad, 25 to 45", 64],
  ["Silver decor", "Home owners", 42],
  ["Festive offer", "Past visitors", 21],
  ["Corporate gifts", "Business owners", 12],
];
const fills = ["bg-[#ff4d31]", "bg-neutral-950", "bg-[#ff4d31]/50", "bg-[#ff4d31]/25"];
// which campaign the next lead comes from, on repeat
const leadOrder = [0, 1, 0, 2, 0, 1, 3, 0, 2, 1];

function SelverraApp() {
  const [ref, tick] = useTick(2400);
  const counts = campaigns.map(
    ([, , base], i) =>
      base +
      Array.from({ length: tick }, (_, k) => leadOrder[k % leadOrder.length]).filter((x) => x === i)
        .length,
  );
  const latest = tick > 0 ? leadOrder[(tick - 1) % leadOrder.length] : -1;
  return (
    <Window
      innerRef={ref}
      title="Leads by campaign"
      badge={
        <motion.span
          key={tick}
          initial={tick ? { scale: 0.85, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(pill, green)}
        >
          New lead, just now
        </motion.span>
      }
    >
      <ul className="divide-y divide-neutral-200">
        {campaigns.map(([name, who], i) => (
          <li
            key={name}
            className={cn(
              "-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-500 sm:py-3",
              latest === i && "bg-[#ff4d31]/[0.07]",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold sm:text-sm">{name}</span>
              <span className="block truncate text-[11px] text-neutral-500 sm:text-xs">{who}</span>
            </span>
            <span className="hidden h-1.5 w-28 shrink-0 rounded-full bg-neutral-100 min-[420px]:block sm:w-32">
              <span
                className={cn(
                  "block h-full rounded-full transition-[width] duration-700",
                  fills[i],
                )}
                style={{ width: `${Math.min(100, (counts[i] / 80) * 100)}%` }}
              />
            </span>
            <span className="w-6 text-right text-sm font-semibold tabular-nums">{counts[i]}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

/* ----------------------------------------------------------- Vertex Reality */

const enquiries: [what: string, from: string, to: string][] = [
  ["Two-bed, Bodakdev", "From 99acres", "Neha"],
  ["Villa, Bopal", "From MagicBricks", "Arjun"],
  ["Office, SG Highway", "From a property page", "Neha"],
  ["Shop, Navrangpura", "From 99acres", "Arjun"],
  ["Three-bed, Thaltej", "From Instagram", "Neha"],
  ["Plot, Shela", "From a referral", "Arjun"],
];

function RealityApp() {
  const [ref, tick] = useTick(3000);
  const [assigning, setAssigning] = useState(false);
  useEffect(() => {
    if (!tick) return;
    // a new enquiry lands unassigned, then gets an owner a moment later
    setAssigning(true);
    const id = setTimeout(() => setAssigning(false), 1000);
    return () => clearTimeout(id);
  }, [tick]);
  const newest = tick + 3;
  const rows = [0, 1, 2, 3].map((k) => newest - k);
  return (
    <Window innerRef={ref} title="New enquiries">
      <ul className="relative">
        <AnimatePresence initial={false}>
          {rows.map((n, k) => {
            const [what, from, to] = enquiries[n % enquiries.length];
            const open = k === 0 && assigning;
            return (
              <motion.li
                key={n}
                layout
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="flex items-center gap-3 border-b border-neutral-200 py-2 last:border-0 sm:py-3"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-white">
                  <Building2 className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold sm:text-sm">
                    {what}
                  </span>
                  <span className="block truncate text-[11px] text-neutral-500 sm:text-xs">
                    {from}
                  </span>
                </span>
                <span
                  className={cn(
                    pill,
                    "transition-colors",
                    open ? "bg-neutral-100 text-neutral-500" : green,
                  )}
                >
                  {open ? "Assigning..." : `Given to ${to}`}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </Window>
  );
}

/* ---------------------------------------------------------------- Luxerefy */

function LuxerefyApp() {
  const [ref, tick] = useTick(1500);
  // the last item moves across, then the loop starts again
  const step = tick % 5;
  const moved = step >= 3;
  const rows: [React.ElementType, string, string, React.ReactNode][] = [
    [Globe, "Domain", "In the client's name", <span className={cn(pill, green)}>Theirs</span>],
    [LayoutGrid, "CRM", "Running on that domain", <span className={cn(pill, green)}>Live</span>],
    [
      Database,
      "Database and code",
      moved ? "In the client's account" : "Moving to the client's account",
      <span className={cn(pill, moved ? green : "bg-[#ff4d31]/10 text-[#c2311b]")}>
        {moved ? "Theirs" : "Being handed over"}
      </span>,
    ],
  ];
  return (
    <Window innerRef={ref} title="What the client owns">
      <ul>
        {rows.map(([Icon, name, sub, badge], i) => (
          <li
            key={name}
            className="flex items-center gap-3 border-b border-neutral-200 py-2.5 last:border-0 sm:py-3.5"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-white">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold sm:text-sm">{name}</span>
              <span className="block truncate text-[11px] text-neutral-500 sm:text-xs">{sub}</span>
              {i === 2 && (
                <span className="mt-1.5 block h-1 w-full max-w-40 rounded-full bg-neutral-100">
                  <span
                    className="block h-full rounded-full bg-[#ff4d31] transition-[width] duration-1000"
                    style={{ width: `${[30, 55, 85, 100, 100][step]}%` }}
                  />
                </span>
              )}
            </span>
            {badge}
          </li>
        ))}
      </ul>
    </Window>
  );
}

/* --------------------------------------------------------------- Vertex OS */

const work: [project: string, company: "VMH" | "VTH", pct: number][] = [
  ["Brand film edit", "VMH", 70],
  ["Clinic CRM build", "VTH", 45],
  ["Reels pack, March", "VMH", 90],
  ["Stock app, phase 2", "VTH", 20],
];
const views = ["All", "VMH", "VTH"] as const;

function VertexOsApp() {
  const [ref, tick] = useTick(2600);
  // the company switch flips on its own, and every list follows it
  const view = views[tick % views.length];
  const rows = work.filter(([, c]) => view === "All" || c === view);
  return (
    <Window
      innerRef={ref}
      title="Projects"
      badge={
        <span className="flex shrink-0 rounded-full bg-neutral-100 p-0.5 text-[11px] font-semibold sm:text-xs">
          {views.map((v) => (
            <span
              key={v}
              className={cn(
                "rounded-full px-2 py-0.5 transition-colors sm:px-2.5",
                v === view ? "bg-neutral-950 text-white" : "text-neutral-500",
              )}
            >
              {v}
            </span>
          ))}
        </span>
      }
    >
      <ul>
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map(([project, company, pct]) => (
            <motion.li
              key={project}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="flex items-center gap-3 border-b border-neutral-200 py-2 last:border-0 sm:py-3"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold sm:text-sm">
                  {project}
                </span>
                <span className="mt-1.5 block h-1 max-w-40 rounded-full bg-neutral-100">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      company === "VMH" ? "bg-neutral-950" : "bg-[#ff4d31]",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </span>
              </span>
              <span className={cn(pill, "bg-neutral-100 text-neutral-700")}>{company}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Window>
  );
}

/* ------------------------------------------------------------------ Mailer */

const batches: [name: string, to: string, size: number][] = [
  ["Bookkeeping intro", "CPA firms, Texas", 120],
  ["Tax season follow-up", "Past enquiries", 64],
  ["Payroll offer", "Small businesses, Florida", 180],
  ["Monthly newsletter", "Clients", 36],
];

function MailerApp() {
  const [ref, tick] = useTick(1700);
  // batches send one after another; the run restarts once all four are out
  const step = tick % (batches.length + 2);
  const state = (i: number) => (step > i + 1 ? "Sent" : step === i + 1 ? "Sending" : "Queued");
  const total = batches.reduce((s, b) => s + b[2], 0);
  const sent = batches.reduce((s, b, i) => s + (state(i) === "Sent" ? b[2] : 0), 0);
  return (
    <Window
      innerRef={ref}
      title="Outreach today"
      badge={
        <span className={cn(pill, "bg-neutral-100 text-neutral-700 tabular-nums")}>
          Sent {sent} of {total}
        </span>
      }
    >
      <ul>
        {batches.map(([name, to], i) => {
          const s = state(i);
          return (
            <li
              key={name}
              className="flex items-center gap-3 border-b border-neutral-200 py-2 last:border-0 sm:py-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-neutral-100 text-neutral-600">
                {s === "Sent" ? (
                  <Check className="h-4 w-4 text-green-700" aria-hidden />
                ) : (
                  <Mail className="h-4 w-4" aria-hidden />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold sm:text-sm">{name}</span>
                <span className="block truncate text-[11px] text-neutral-500 sm:text-xs">{to}</span>
              </span>
              <span
                className={cn(
                  pill,
                  "transition-colors",
                  s === "Sent" && green,
                  s === "Sending" && "bg-[#ff4d31]/10 text-[#c2311b]",
                  s === "Queued" && "bg-neutral-100 text-neutral-500",
                )}
              >
                {s}
              </span>
            </li>
          );
        })}
      </ul>
    </Window>
  );
}

const apps: Record<string, () => React.ReactElement> = {
  selverra: SelverraApp,
  "vertex-reality": RealityApp,
  luxerefy: LuxerefyApp,
  "vertex-os": VertexOsApp,
  "effinanceforacc-mailer": MailerApp,
};

/** The running screen for a login-only project, or null if it has none. */
export function MiniApp({ slug }: { slug: string }) {
  const App = apps[slug];
  return App ? <App /> : null;
}

/** Orange stage the screens sit on: a soft highlight at the top, burning down to near-black at the edges. */
export const stage =
  "relative overflow-hidden rounded-[1.35rem] bg-[#ff4d31] bg-[radial-gradient(ellipse_55%_42%_at_50%_0%,rgba(255,255,255,0.32),transparent_75%),radial-gradient(ellipse_95%_95%_at_50%_0%,transparent_30%,rgba(0,0,0,0.72))]";

/** Dark stage for websites: black, lit orange from below (as in the mockup). */
const ember =
  "relative overflow-hidden rounded-[1.35rem] bg-black bg-[radial-gradient(ellipse_120%_110%_at_50%_100%,rgba(255,77,49,1),rgba(255,77,49,0.6)_45%,rgba(255,77,49,0.12)_85%)]";

/**
 * The visual for a project card. Systems run their sample screen on the orange stage.
 * Websites show the real desktop and phone screenshots on the dark stage; on hover the
 * desktop scrolls through the full page and the phone lifts.
 */
export function ProjectStage({ project: p, className }: { project: Project; className?: string }) {
  if (p.kind === "app")
    return (
      <div aria-hidden className={cn(stage, className)}>
        <MiniApp slug={p.slug} />
      </div>
    );
  return (
    <div aria-hidden className={cn(ember, className)}>
      <div className="absolute top-[9%] right-[22%] bottom-0 left-[6%] overflow-hidden rounded-t-xl bg-white shadow-[0_0_0_5px_rgba(255,255,255,0.1),0_30px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1.5 motion-reduce:transition-none">
        <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-neutral-300" />
          ))}
          <span className="mx-auto truncate pr-6 text-[11px] text-neutral-500">
            {p.url ? new URL(p.url).host : ""}
          </span>
        </div>
        <img
          src={projectImage(p.slug, "full")}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-[object-position] duration-[5000ms] ease-in-out group-hover:object-bottom motion-reduce:transition-none"
        />
      </div>
      <div className="absolute right-[6%] bottom-[-14%] aspect-[9/19] w-[25%] rounded-[1rem] bg-neutral-950 p-1 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/15 transition-transform duration-500 group-hover:-translate-y-3 motion-reduce:transition-none sm:rounded-[1.6rem] sm:p-1.5">
        <img
          src={projectImage(p.slug, "mobile")}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-[0.75rem] object-cover object-top sm:rounded-[1.2rem]"
        />
      </div>
    </div>
  );
}
