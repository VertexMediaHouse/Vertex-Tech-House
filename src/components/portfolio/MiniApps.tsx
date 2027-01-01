import { useEffect, useRef, useState } from "react";
import type * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Bell,
  Building2,
  CalendarDays,
  Check,
  FileSpreadsheet,
  Megaphone,
  Phone,
  Filter,
  Globe,
  LayoutGrid,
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
  luxerefy: "Custom CRM",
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
  active = 0,
}: {
  title: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  /** which sidebar icon is lit */
  active?: number;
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
            className={cn("h-4 w-4", i === active ? "text-[#ff4d31]" : "text-neutral-500")}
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

/** Fades a list row up into place, one after another, each time its screen opens. */
const rowIn = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.1 + i * 0.12, duration: 0.45, ease: [0.2, 0.9, 0.25, 1] as const },
});

const roles: [role: string, scope: string, sees: string[]][] = [
  ["Owner", "Whole business", ["Every campaign", "Every lead", "Team results"]],
  ["Manager", "Their team", ["Team leads", "Assign and move"]],
  ["Sales person", "Their own list", ["Assigned leads", "Next call"]],
];

function SelverraRoles() {
  return (
    <Window title="Who sees what" active={1}>
      <ul className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
        {roles.map(([role, scope, sees], i) => (
          <motion.li
            key={role}
            {...rowIn(i)}
            className="rounded-xl bg-neutral-100 p-3 sm:rounded-2xl sm:p-4"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ff4d31]/15 text-sm font-semibold text-[#e8462c]">
              {role[0]}
            </span>
            <p className="mt-2 text-sm font-semibold sm:mt-3 sm:text-base">{role}</p>
            <p className="text-xs text-neutral-500 sm:text-[13px]">{scope}</p>
            <ul className="mt-1.5 hidden space-y-1 text-[13px] min-[420px]:block sm:mt-2.5">
              {sees.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <Check aria-hidden className="h-3.5 w-3.5 shrink-0 text-green-700" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ul>
    </Window>
  );
}

type Tone = "green" | "orange" | "grey";
const tones: Record<Tone, string> = {
  green,
  orange: "bg-[#ff4d31]/15 text-neutral-900",
  grey: "bg-neutral-100 text-neutral-600",
};
type Row = [icon: React.ElementType, title: string, sub: string, state: string, tone: Tone];

/** Walkthrough screen: rows with an icon, two lines and a status pill. */
function ListScreen({ title, active, rows }: { title: string; active?: number; rows: Row[] }) {
  return (
    <Window title={title} active={active}>
      <ul className="divide-y divide-neutral-200">
        {rows.map(([Icon, name, sub, state, tone], i) => (
          <motion.li key={name} {...rowIn(i)} className="flex items-center gap-3 py-2.5 sm:py-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-white">
              <Icon aria-hidden className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold sm:text-sm">{name}</span>
              <span className="block truncate text-[11px] text-neutral-500 sm:text-xs">{sub}</span>
            </span>
            <span className={cn(pill, tones[tone])}>{state}</span>
          </motion.li>
        ))}
      </ul>
    </Window>
  );
}

const tickets: Row[] = [
  [Filter, "Show city on the lead card", "Raised by the owner", "Done", "green"],
  [NotebookTabs, "Export leads to a sheet", "Raised by a manager", "In progress", "orange"],
  [Megaphone, "Filter by ad set", "Raised by sales", "New", "grey"],
  [Bell, "Alert when a new lead lands", "Raised by the owner", "Done", "green"],
];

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

const apps: Record<string, () => React.ReactElement> = {
  selverra: SelverraApp,
  luxerefy: LuxerefyApp,
};

/* Extra walkthrough screens for the case study pages. Sample data, like the cards. */

const listings: Row[] = [
  [Building2, "Penthouse, Sindhu Bhavan Road", "3 leads, from 99acres", "Matched", "green"],
  [Building2, "Villa, Shela", "2 leads, from Instagram", "Matched", "green"],
  [Building2, "Duplex, Thaltej", "Site visit Saturday, a referral", "Visit", "orange"],
  [Building2, "Bungalow, Bopal", "1 lead, from the website", "New", "grey"],
];
const today: Row[] = [
  [CalendarDays, "Site visit, penthouse", "10:30, Sindhu Bhavan Road", "Confirmed", "green"],
  [Phone, "Follow-up call", "Villa lead, 12:00", "To do", "grey"],
  [FileSpreadsheet, "Send the price sheet", "Duplex lead", "Done", "green"],
  [Users, "Team review", "Sales goals, 17:00", "To do", "grey"],
];

/** Tabbed screens for a project's case study; the first is the screen its card runs. */
export const walkthroughs: Record<string, [label: string, Screen: () => React.ReactElement][]> = {
  selverra: [
    ["Leads arrive", SelverraApp],
    ["Each role, its own access", SelverraRoles],
    ["Requests as tickets", () => <ListScreen title="Tickets" active={3} rows={tickets} />],
  ],
  luxerefy: [
    ["Owned by them", LuxerefyApp],
    ["Leads on each listing", () => <ListScreen title="Properties" rows={listings} />],
    ["Today's visits and tasks", () => <ListScreen title="Today" active={3} rows={today} />],
  ],
};

/** The running screen for a login-only project, or null if it has none. */
export function MiniApp({ slug }: { slug: string }) {
  const App = apps[slug];
  return App ? <App /> : null;
}

/** Orange stage the screens sit on: a soft highlight at the top, burning down to near-black at the edges. */
export const stage =
  "relative overflow-hidden rounded-[1.35rem] bg-[#ff4d31] bg-[radial-gradient(ellipse_55%_42%_at_50%_0%,rgba(255,255,255,0.32),transparent_75%),radial-gradient(ellipse_95%_95%_at_50%_0%,transparent_30%,rgba(0,0,0,0.72))]";

/** Dark stage for screenshots: black, lit orange from below (as in the mockup). */
const ember =
  "relative overflow-hidden rounded-[1.35rem] bg-black bg-[radial-gradient(ellipse_120%_110%_at_50%_100%,rgba(255,77,49,1),rgba(255,77,49,0.6)_45%,rgba(255,77,49,0.12)_85%)]";

/**
 * The visual for a project card. Systems run their sample screen on the orange stage.
 * Websites, and apps with real sign-in screenshots (`shots`), show the desktop and phone
 * screenshots on the dark stage; on hover the desktop scrolls through the full page and the phone lifts.
 */
export function ProjectStage({ project: p, className }: { project: Project; className?: string }) {
  if (p.kind === "app" && !p.shots)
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
            {p.url ? new URL(p.url).host : p.shots}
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
