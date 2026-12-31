import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Box,
  Check,
  ChevronRight,
  Filter,
  LayoutGrid,
  MessageCircle,
  ShoppingCart,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { calTrigger } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/Logo";
import { orangeBtn } from "./ui";

/*
 * Home hero: the promise, the five things the system runs, and the system itself. The dashboard's
 * menu switches screens, so visitors can click through before they book. All figures are sample data.
 */

const chips = [
  ["Leads", Filter],
  ["Orders", ShoppingCart],
  ["Stock", Box],
  ["Money", Wallet],
  ["People", Users],
] as const;

export function Hero() {
  // The device stage rises and settles while the page scrolls to it, then pins in the middle of
  // the viewport. While pinned, scrolling moves the dashboard's own feed, like scrolling a phone;
  // once the feed ends the pin lets go and the page carries on.
  const track = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const start = useMotionValue(1); // page scroll at which the stage pins
  const top = useMotionValue(88); // sticky offset that centres the stage, below the navbar
  const depth = useMotionValue(0); // how far the dashboard feed scrolls while pinned
  useEffect(() => {
    const measure = () => {
      const t = track.current;
      const st = sticky.current;
      if (!t || !st) return;
      const pinTop = Math.max(88, (window.innerHeight - st.offsetHeight) / 2);
      top.set(pinTop);
      start.set(t.getBoundingClientRect().top + window.scrollY - pinTop);
    };
    // fires once on observe, then on resizes, font swaps and late content above the stage
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [start, top]);
  const progress = useTransform([scrollY, start], ([y, e]: number[]) =>
    e <= 0 ? 1 : Math.min(1, Math.max(0, y / e)),
  );
  const inner = useTransform([scrollY, start, depth], ([y, e, d]: number[]) =>
    Math.min(d, Math.max(0, y - e)),
  );
  const eased = useSpring(progress, { stiffness: 160, damping: 30, mass: 0.4 });
  const rotateX = useTransform(eased, [0, 1], [22, 0]);
  const scale = useTransform(eased, [0, 1], [0.88, 1]);

  return (
    <section className="dark relative -mt-20 overflow-clip bg-black px-4 pt-32 pb-20 text-white sm:px-6 md:px-8 md:pt-40 md:pb-28">
      {/* faint grid, fading out towards the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_45%_at_50%_25%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5.25rem]">
            The AI operating system for your business
          </h1>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {chips.map(([label, Icon]) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pr-4 pl-1 text-[15px] font-medium"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] shadow-[0_4px_14px_-4px_rgba(255,77,49,0.9)] ring-1 ring-white/25">
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg text-neutral-300">
            All managed in one place, built around how you work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" className={orangeBtn} {...calTrigger}>
              Book a discovery call
            </button>
            <a
              href="#savings"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-neutral-900 px-6 py-3 text-[15px] font-semibold transition-colors hover:bg-neutral-800"
            >
              Check what you'd save
            </a>
          </div>
        </div>

        <motion.div ref={track} className="mx-auto mt-16 md:mt-24">
          <motion.div ref={sticky} className="sticky" style={{ top }}>
            {/* orange glow and dome rising behind the dashboard */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 left-1/2 h-[44rem] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_45%_at_50%_45%,rgba(255,77,49,0.45),transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 left-1/2 h-[30rem] w-[110%] max-w-[46rem] -translate-x-1/2 rounded-[50%] border-t border-[#ff4d31]/80 bg-[radial-gradient(ellipse_50%_35%_at_50%_0%,rgba(255,120,90,0.5),transparent)] md:-top-24"
            />
            {/* dark slopes on both sides, so the light seems to rise from behind the screen */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-24 -left-[20%] hidden h-[40rem] w-[60%] bg-black [clip-path:polygon(0_18%,100%_62%,100%_100%,0_100%)] md:block"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute top-24 -right-[20%] hidden h-[40rem] w-[60%] bg-black [clip-path:polygon(0_62%,100%_18%,100%_100%,0_100%)] md:block"
            />
            <motion.div
              style={
                reduce
                  ? undefined
                  : { rotateX, scale, transformPerspective: 1400, transformOrigin: "50% 0%" }
              }
            >
              <Dashboard inner={inner} depth={depth} start={start} />
            </motion.div>
            <Phone progress={progress} eased={reduce ? undefined : eased} />
          </motion.div>
          {/* room for the pin: a sticky element can't travel into its parent's padding */}
          <motion.div aria-hidden style={{ height: depth }} />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ dashboard */

const screens = {
  Home: [LayoutGrid, HomeScreen],
  Deals: [Filter, DealsScreen],
  Stock: [Box, StockScreen],
  Money: [Wallet, MoneyScreen],
  People: [Users, PeopleScreen],
} as const;
type Screen = keyof typeof screens;

const card = "rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4";
const label = "text-xs text-neutral-400 sm:text-[13px]";

function Dashboard({
  inner,
  depth,
  start,
}: {
  inner: MotionValue<number>;
  depth: MotionValue<number>;
  start: MotionValue<number>;
}) {
  const view = useRef<HTMLDivElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const offsets = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const today = useToday();
  const reduce = useReducedMotion();
  const y = useTransform(inner, (v) => -v);

  useEffect(() => {
    const v = view.current;
    const f = feed.current;
    if (!v || !f) return;
    const measure = () => {
      depth.set(Math.max(0, f.offsetHeight - v.clientHeight));
      offsets.current = Array.from(f.children, (c) => (c as HTMLElement).offsetTop);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(f);
    ro.observe(v);
    return () => ro.disconnect();
  }, [depth]);

  // the menu follows whichever screen is in view
  useMotionValueEvent(inner, "change", (pos) => {
    const o = offsets.current;
    let i = 0;
    o.forEach((t, j) => {
      if (t <= pos + 60) i = j;
    });
    setActive(pos >= depth.get() - 2 ? o.length - 1 : i);
  });

  // the menu (and keyboard focus) scroll the page to that screen
  const go = (i: number) =>
    window.scrollTo({
      top: start.get() + Math.min(offsets.current[i] ?? 0, depth.get()),
      behavior: reduce ? "auto" : "smooth",
    });

  const names = Object.keys(screens) as Screen[];
  return (
    <div className="relative rounded-[1.9rem] bg-gradient-to-b from-white/25 via-white/10 to-white/5 p-px shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] lg:w-[77%]">
      <div className="rounded-[1.85rem] bg-neutral-900/90 p-1.5 backdrop-blur">
        <div className="flex flex-col overflow-hidden rounded-[1.4rem] bg-neutral-950 sm:flex-row">
          <nav
            aria-label="Sample dashboard"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-white/10 p-2 sm:w-24 sm:flex-col sm:items-center sm:border-r sm:border-b-0 sm:py-5"
          >
            <span className="mb-3 hidden h-10 w-10 place-items-center rounded-xl bg-[#ff4d31] sm:grid">
              <Logo className="h-5 w-5 brightness-0 invert" />
            </span>
            {names.map((s, i) => {
              const Icon = screens[s][0];
              return (
                <button
                  key={s}
                  type="button"
                  aria-current={active === i ? "true" : undefined}
                  onClick={() => go(i)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-[13px] text-neutral-400 transition-colors hover:text-white sm:w-full sm:flex-col sm:gap-1 sm:px-0 sm:py-2.5",
                    active === i && "bg-white/10 text-white",
                  )}
                >
                  <Icon className={cn("h-4 w-4", active === i && "text-[#ff4d31]")} aria-hidden />
                  {s}
                </button>
              );
            })}
          </nav>

          <div className="min-w-0 flex-1 p-4 sm:p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xl font-semibold md:text-2xl">{today.greeting}, Meera</p>
                <p className="mt-0.5 text-sm text-neutral-400">{today.date}</p>
              </div>
              <a href="#ai" className={cn(orangeBtn, "shrink-0 px-4 py-2 text-sm")}>
                <Sparkles className="h-4 w-4" aria-hidden />
                Ask AI
              </a>
            </div>
            {/* overflow-clip, not hidden: focus can't scroll it, so the page scroll stays in charge */}
            <div
              ref={view}
              className="mt-5 h-[22rem] overflow-clip [mask-image:linear-gradient(to_bottom,black_92%,transparent)]"
            >
              <motion.div ref={feed} style={{ y }} className="relative space-y-8 pb-4">
                {names.map((s, i) => {
                  const Body = screens[s][1];
                  return (
                    <section
                      key={s}
                      aria-label={s}
                      onFocus={(e) => e.target.matches(":focus-visible") && go(i)}
                    >
                      {i > 0 && <p className="mb-3 text-sm font-semibold text-neutral-300">{s}</p>}
                      <Body />
                    </section>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Greeting and date for the visitor's own clock, set after mount so server and client agree. */
function useToday() {
  const [t, setT] = useState({ greeting: "Good morning", date: "Wednesday, 30 December" });
  useEffect(() => {
    const now = new Date();
    const h = now.getHours();
    setT({
      greeting: h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening",
      date: now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
    });
  }, []);
  return t;
}

function Stat({ name, value, note }: { name: string; value: string; note?: string }) {
  return (
    <div className={card}>
      <p className={label}>{name}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums sm:text-2xl">{value}</p>
      {note && <p className="mt-1 text-xs text-neutral-500">{note}</p>}
    </div>
  );
}

const revenue = [34, 52, 41, 60, 48, 66, 58, 72, 63, 80, 74, 100];

function HomeScreen() {
  const [approved, setApproved] = useState(false);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat name="New leads" value="248" />
        <Stat name="Deals won" value="$84,200" />
        <Stat name="Orders to ship" value="36" />
      </div>
      <div className="grid gap-3 md:grid-cols-[1.5fr_1fr]">
        <div className={card}>
          <p className={label}>Revenue, December</p>
          <p className="mt-1 text-2xl font-semibold">$84,000</p>
          <div aria-hidden className="mt-4 flex h-32 items-end gap-1.5">
            {revenue.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={cn(
                  "flex-1 rounded-md",
                  i === revenue.length - 1
                    ? "bg-gradient-to-t from-[#ff4d31]/40 to-[#ff4d31]"
                    : "bg-gradient-to-t from-white/5 to-white/20",
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_100%_100%,rgba(255,77,49,0.55),transparent_70%)] p-4">
          <Sparkles className="h-5 w-5 text-white" aria-hidden />
          <p className="mt-6 text-lg leading-snug font-medium">
            {approved
              ? "Order sent to Shree Metals. Delivery on Thursday."
              : "PVC pipe runs out on Friday. I drafted the order."}
          </p>
          <button
            type="button"
            onClick={() => setApproved(true)}
            disabled={approved}
            className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 disabled:bg-white/15 disabled:text-white"
          >
            {approved && <Check className="h-4 w-4" aria-hidden />}
            {approved ? "Approved" : "Approve"}
          </button>
        </div>
      </div>
    </div>
  );
}

const pipeline: [stage: string, deals: [string, string][]][] = [
  [
    "New",
    [
      ["Patel Hardware", "$3,200"],
      ["Global Mart", "$5,600"],
    ],
  ],
  [
    "Proposal",
    [
      ["Acme Industries", "$24,000"],
      ["Sunrise Retail", "$8,400"],
    ],
  ],
  ["Won", [["Mehta Traders", "$12,900"]]],
];

function DealsScreen() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {pipeline.map(([stage, deals]) => (
        <div key={stage} className="rounded-2xl bg-white/[0.03] p-3">
          <p className="flex items-center gap-2 px-1 text-[13px] text-neutral-400">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                stage === "Won" ? "bg-green-500" : "bg-[#ff4d31]",
              )}
            />
            {stage} · {deals.length}
          </p>
          <ul className="mt-3 space-y-2">
            {deals.map(([name, value]) => (
              <li key={name} className={card}>
                <p className="text-sm font-medium">{name}</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">{value}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const stock: [item: string, left: number, max: number, note: string][] = [
  ["PVC pipe, 1 inch", 84, 600, "Runs out Friday"],
  ["Steel sheet, 2 mm", 1240, 2000, "3 weeks left"],
  ["Copper wire", 310, 800, "2 weeks left"],
  ["Door hinges", 2900, 3500, "Plenty"],
];

function StockScreen() {
  return (
    <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
      {stock.map(([item, left, max, note]) => {
        const low = left / max < 0.2;
        return (
          <li key={item} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 p-4">
            <p className="text-sm font-medium">{item}</p>
            <p className={cn("text-sm tabular-nums", low ? "text-[#ff4d31]" : "text-neutral-400")}>
              {left.toLocaleString("en-US")} left
            </p>
            <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <span
                className={cn("block h-full rounded-full", low ? "bg-[#ff4d31]" : "bg-white/60")}
                style={{ width: `${(left / max) * 100}%` }}
              />
            </span>
            <p className="text-xs text-neutral-500">{note}</p>
          </li>
        );
      })}
    </ul>
  );
}

const owed: [name: string, amount: string, late: string][] = [
  ["Mehta Traders", "$5,200", "18 days late"],
  ["Sunrise Retail", "$3,940", "9 days late"],
  ["Global Mart", "$2,200", "4 days late"],
];

function MoneyScreen() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat name="Came in, December" value="$96,300" />
        <Stat name="Went out" value="$61,850" />
        <Stat name="To collect" value="$21,450" />
      </div>
      <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
        {owed.map(([name, amount, late]) => (
          <li key={name} className="flex items-center justify-between gap-4 p-4 text-sm">
            <span className="font-medium">{name}</span>
            <span className="text-neutral-400 tabular-nums">
              {amount}, {late}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const requests: [who: string, what: string][] = [
  ["Neha Shah", "Leave on Friday"],
  ["Arjun Mehta", "Travel expense, $120"],
  ["December payroll", "$38,400, ready to release"],
];

function PeopleScreen() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat name="In today" value="42 of 46" />
        <Stat name="On leave" value="3" />
        <Stat name="Open roles" value="2" />
      </div>
      <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
        {requests.map(([who, what]) => (
          <li key={who} className="flex items-center justify-between gap-4 p-4 text-sm">
            <span>
              <span className="block font-medium">{who}</span>
              <span className="text-neutral-400">{what}</span>
            </span>
            <button
              type="button"
              disabled={done.includes(who)}
              onClick={() => setDone((d) => [...d, who])}
              className="shrink-0 rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold transition-colors hover:bg-white/10 disabled:border-transparent disabled:text-green-500"
            >
              {done.includes(who) ? "Done" : "Approve"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------------- phone */

const waiting = [
  [MessageCircle, "New WhatsApp lead"],
  [Box, "Approve a purchase"],
  [Users, "Release payroll"],
] as const;

function Phone({
  progress,
  eased,
}: {
  progress: MotionValue<number>;
  eased?: MotionValue<number>;
}) {
  const [ping, setPing] = useState(false);
  // the notification lands once the phone has settled
  useMotionValueEvent(progress, "change", (v) => {
    if (v > 0.92) setPing(true);
  });
  const fallback = useMotionValue(1);
  const y = useTransform(eased ?? fallback, [0, 1], [240, 0]);
  const rotate = useTransform(eased ?? fallback, [0, 1], [8, 0]);

  return (
    <motion.div
      style={{ y, rotate }}
      aria-hidden
      className="absolute top-12 right-0 hidden w-64 overflow-hidden rounded-[2.75rem] border-[7px] border-neutral-800 bg-neutral-50 p-4 pt-3 text-neutral-950 shadow-[0_40px_100px_-20px_rgba(0,0,0,1)] ring-1 ring-white/15 lg:block xl:w-[17rem]"
    >
      <div className="mx-auto h-6 w-24 rounded-full bg-black" />
      {/* one notification arrives a moment after the phone comes into view */}
      <AnimatePresence>
        {ping && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute inset-x-3 top-11 z-10 flex items-start gap-2.5 rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-green-600 text-white">
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] leading-snug">
              <span className="block font-semibold">New lead, scored hot</span>
              Rohan Kapoor asked about a two-bed flat. Given to Neha.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-5 text-2xl font-semibold tracking-tight">Hi, Meera</p>
      <div className="mt-4 rounded-2xl bg-[#ff4d31] bg-[linear-gradient(135deg,rgba(255,255,255,0.25),transparent_60%)] p-4 text-white shadow-lg shadow-[#ff4d31]/40">
        <p className="text-xs">Cash to collect</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">$21,450</p>
      </div>
      <p className="mt-5 text-sm font-semibold">Waiting for you</p>
      <ul className="mt-2 divide-y divide-neutral-200">
        {waiting.map(([Icon, text], i) => (
          <li key={text} className="flex items-center gap-3 py-2.5 text-[13px] font-medium">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ff4d31]/10 text-[#ff4d31]">
              <Icon className="h-3.5 w-3.5" />
            </span>
            {text}
            {i === 0 && ping ? (
              <span className="ml-auto rounded-full bg-[#ff4d31] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                Now
              </span>
            ) : (
              <ChevronRight className="ml-auto h-3.5 w-3.5 text-neutral-400" />
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
