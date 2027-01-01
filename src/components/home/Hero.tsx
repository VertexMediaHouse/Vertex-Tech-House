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
  ChevronRight,
  ChevronsUpDown,
  Filter,
  LayoutGrid,
  MessageCircle,
  ShoppingCart,
  Search,
  Users,
  Wallet,
} from "lucide-react";
import { calTrigger } from "@/lib/contact";
import { cn } from "@/lib/utils";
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
      const pinTop =
        window.innerWidth < 640 ? 88 : Math.max(88, (window.innerHeight - st.offsetHeight) / 2);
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
    <section className="dark relative -mt-24 overflow-clip bg-black px-4 pt-32 pb-20 text-white sm:px-6 md:px-8 md:pt-40 md:pb-28">
      {/* faint grid, fading out towards the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:58px_58px] [background-position:center_top] [mask-image:linear-gradient(90deg,transparent,black_10%,black_28%,transparent_42%,transparent_58%,black_72%,black_90%,transparent),linear-gradient(black_10%,black_60%,transparent_85%)] [mask-composite:intersect]"
      />

      <div className="relative mx-auto max-w-[88rem]">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5.25rem]">
            The AI operating system for your business
          </h1>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {chips.map(([label, Icon]) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-5 pl-1.5 text-[17px] font-medium"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] shadow-[0_4px_14px_-4px_rgba(255,77,49,0.9)] ring-1 ring-white/25">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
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
              className="pointer-events-none absolute -top-40 left-1/2 h-[44rem] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_45%_at_50%_45%,rgba(255,77,49,0.55),transparent)]"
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

// [icon, screen, count badge in the sidebar]
const screens = {
  Home: [LayoutGrid, HomeScreen, ""],
  Deals: [Filter, DealsScreen, "5"],
  Stock: [Box, StockScreen, "1"],
  Money: [Wallet, MoneyScreen, "3"],
  People: [Users, PeopleScreen, "3"],
} as const;
type Screen = keyof typeof screens;

const box = "rounded-xl border border-white/10";
const small = "text-[11px] text-neutral-500";
const act =
  "shrink-0 rounded-md border border-white/15 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-white/10 disabled:border-transparent disabled:text-green-500";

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
    <div className="relative rounded-[1.4rem] bg-white/[0.06] p-1 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] ring-1 ring-white/10 lg:w-[80%]">
      <div className="flex flex-col overflow-hidden rounded-[1.1rem] bg-neutral-950 sm:flex-row">
        <nav
          aria-label="Sample dashboard"
          className="order-last grid shrink-0 grid-cols-5 gap-1 border-t border-white/10 p-1.5 sm:order-none sm:flex sm:w-16 sm:flex-col sm:border-t-0 sm:border-r sm:p-2 lg:w-52 lg:p-3"
        >
          <div className="mb-3 hidden items-center gap-2.5 p-1 sm:flex">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-neutral-800 text-[11px] font-semibold">
              KH
            </span>
            <span className="hidden min-w-0 flex-1 leading-tight lg:block">
              <span className="block truncate text-[13px] font-semibold">Kaveri Hardware</span>
              <span className={small}>Ahmedabad</span>
            </span>
            <ChevronsUpDown className="hidden h-3.5 w-3.5 text-neutral-500 lg:block" aria-hidden />
          </div>
          {names.map((s, i) => {
            const [Icon, , count] = screens[s];
            return (
              <button
                key={s}
                type="button"
                aria-current={active === i ? "true" : undefined}
                onClick={() => go(i)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg py-2 text-[11px] text-neutral-400 transition-colors hover:bg-white/5 hover:text-white sm:py-2.5 lg:flex-row lg:gap-2.5 lg:px-2.5 lg:py-2 lg:text-[13px]",
                  active === i && "bg-white/[0.08] text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span className="sm:max-lg:sr-only">{s}</span>
                {count && (
                  <span className="ml-auto hidden rounded-md bg-white/10 px-1.5 text-[11px] text-neutral-300 tabular-nums lg:block">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
          <div className="mt-auto hidden items-center gap-2.5 border-t border-white/10 px-1 pt-3 sm:flex">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-800 text-[11px] font-semibold">
              MS
            </span>
            <span className="hidden text-[13px] leading-tight lg:block">
              Meera Shah
              <span className={cn("block", small)}>Owner</span>
            </span>
          </div>
        </nav>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold sm:text-base">Overview</p>
              <p className="text-xs text-neutral-500">{today}</p>
            </div>
            <a
              href="#ai"
              className="flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-[13px] text-neutral-400 transition-colors hover:border-white/20 hover:text-white sm:w-72"
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate max-sm:sr-only">Search customers, invoices, items</span>
              <kbd className="ml-auto hidden rounded border whitespace-nowrap border-white/10 px-1.5 font-sans text-[10px] text-neutral-500 sm:block">
                Ctrl K
              </kbd>
            </a>
          </div>
          {/* overflow-clip, not hidden: focus can't scroll it, so the page scroll stays in charge */}
          <div
            ref={view}
            className="h-[min(26rem,calc(100svh_-_19rem))] overflow-clip px-3 [mask-image:linear-gradient(to_bottom,black,black_calc(100%_-_28px),transparent)] sm:h-[min(30rem,calc(100svh_-_15rem))] sm:px-5"
          >
            <motion.div ref={feed} style={{ y }} className="relative space-y-7 pt-4 pb-4">
              {names.map((s, i) => {
                const Body = screens[s][1];
                return (
                  <section
                    key={s}
                    aria-label={s}
                    onFocus={(e) => e.target.matches(":focus-visible") && go(i)}
                  >
                    {i > 0 && <p className="mb-2.5 text-[13px] font-semibold">{s}</p>}
                    <Body />
                  </section>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Today's date on the visitor's own clock, set after mount so server and client agree. */
function useToday() {
  const [t, setT] = useState("Wednesday, 30 December");
  useEffect(() => {
    setT(
      new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
    );
  }, []);
  return t;
}

/** A row of figures split by hairlines: two across on phones, all across from `sm`. */
function Figures({
  items,
}: {
  items: [name: string, value: string, note: string, tone?: "up" | "late"][];
}) {
  return (
    <dl
      className={cn(
        box,
        "grid grid-cols-2",
        items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4",
      )}
    >
      {items.map(([name, value, note, tone], i) => (
        <div
          key={name}
          className={cn(
            "border-white/10 px-3 py-2.5 sm:px-4 sm:py-3",
            i % 2 === 1 && "border-l",
            i > 1 && "max-sm:border-t",
            i > 0 && "sm:border-l",
          )}
        >
          <dt className="text-xs text-neutral-500">{name}</dt>
          <dd className="mt-0.5 text-lg font-semibold tabular-nums sm:text-xl">{value}</dd>
          <dd
            className={cn(
              small,
              tone === "up" && "text-green-500",
              tone === "late" && "text-[#ff4d31]",
            )}
          >
            {note}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// monthly sales in lakhs, Jan to Dec: March year-end push, monsoon dip, Diwali peak
const revenue = [82, 79, 104, 71, 76, 68, 64, 73, 88, 121, 109, 118];
const peak = Math.max(...revenue);

/** Sample revenue line for the last 12 months, with faint guide lines and month initials. */
function RevenueChart() {
  const w = 300;
  const h = 90;
  const line = revenue
    .map((v, i) => `${(i / (revenue.length - 1)) * w},${h - (v / peak) * (h - 10) - 2}`)
    .join(" ");
  return (
    <div aria-hidden className="mt-3">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-24 w-full">
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1="0"
            x2={w}
            y1={h * f}
            y2={h * f}
            stroke="rgba(255,255,255,0.07)"
            strokeDasharray="2 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <polygon points={`0,${h} ${line} ${w},${h}`} fill="rgba(255,77,49,0.1)" />
        <polyline
          points={line}
          fill="none"
          stroke="#ff4d31"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-1.5 flex justify-between text-[10px] text-neutral-600">
        {[..."JFMAMJJASOND"].map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function HomeScreen() {
  const [ordered, setOrdered] = useState(false);
  const [reminded, setReminded] = useState(false);
  return (
    <div className="space-y-3">
      <Figures
        items={[
          ["New leads, 7 days", "37", "5 more than last week", "up"],
          ["Quotes won, Dec", "₹23.6L", "14 of 31 quotes"],
          ["Orders to ship", "36", "8 due today"],
          ["To collect", "₹14.6L", "₹1.1L overdue", "late"],
        ]}
      />
      <div className="grid gap-3 md:grid-cols-[1.3fr_1fr]">
        <div className={cn(box, "p-3 sm:p-4")}>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[13px] font-medium">Sales</p>
            <p className={small}>Jan to Dec</p>
          </div>
          <p className="mt-1 text-xl font-semibold tabular-nums">
            ₹10.53Cr <span className="text-xs font-normal text-green-500">+11% on last year</span>
          </p>
          <RevenueChart />
        </div>
        <div className={box}>
          <p className="border-b border-white/10 px-3 py-2.5 text-[13px] font-medium sm:px-4">
            Needs you
          </p>
          <ul className="divide-y divide-white/10 text-[13px]">
            <li className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
              <span className="min-w-0 flex-1">
                {ordered ? "PO-0418 sent to Shree Metals" : "PVC pipe 1 inch below reorder level"}
                <span className={cn("block", small)}>
                  {ordered ? "Delivery expected Thursday" : "84 pcs left, reorder 500 pcs"}
                </span>
              </span>
              <button
                type="button"
                className={act}
                disabled={ordered}
                onClick={() => setOrdered(true)}
              >
                {ordered ? "Sent" : "Create PO"}
              </button>
            </li>
            <li className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
              <span className="min-w-0 flex-1">
                Mehta Traders, INV-1042
                <span className={cn("block", small)}>₹52,400, 18 days overdue</span>
              </span>
              <button
                type="button"
                className={act}
                disabled={reminded}
                onClick={() => setReminded(true)}
              >
                {reminded ? "Reminded" : "Remind"}
              </button>
            </li>
            <li className="px-3 py-2.5 sm:px-4">
              December payroll is ready
              <span className={cn("block", small)}>46 people, ₹18.4L</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const pipeline: [stage: string, total: string, deals: [string, string, string, string][]][] = [
  [
    "New",
    "₹88,230",
    [
      ["Patel Hardware", "₹31,750", "NS", "2d"],
      ["Global Mart", "₹56,480", "AM", "Today"],
    ],
  ],
  [
    "Proposal",
    "₹3.2L",
    [
      ["Acme Industries", "₹2,38,600", "MS", "5d"],
      ["Sunrise Retail", "₹83,900", "NS", "1d"],
    ],
  ],
  ["Won", "₹1.3L", [["Mehta Traders", "₹1,28,740", "AM", "28 Dec"]]],
];

function DealsScreen() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {pipeline.map(([stage, total, deals]) => (
        <div key={stage}>
          <p className="flex items-center gap-2 px-0.5 text-xs text-neutral-400">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                stage === "Won" ? "bg-green-500" : "bg-[#ff4d31]",
              )}
            />
            {stage}
            <span className="text-neutral-600">{deals.length}</span>
            <span className="ml-auto tabular-nums">{total}</span>
          </p>
          <ul className="mt-2 space-y-1.5">
            {deals.map(([name, value, owner, age]) => (
              <li key={name} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <p className="text-[13px] font-medium">{name}</p>
                <p className="mt-1 flex items-center gap-2 text-xs text-neutral-400">
                  <span className="tabular-nums">{value}</span>
                  <span className="ml-auto text-neutral-600">{age}</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-neutral-800 text-[9px] font-semibold text-neutral-300">
                    {owner}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const stock: [
  item: string,
  sku: string,
  left: number,
  reorder: number,
  unit: string,
  lasts: string,
][] = [
  ["PVC pipe, 1 inch", "PV-100", 84, 150, "pcs", "Till Friday"],
  ["Steel sheet, 2 mm", "ST-220", 1240, 400, "kg", "3 weeks"],
  ["Copper wire, 2.5 mm", "CW-025", 310, 200, "m", "2 weeks"],
  ["Door hinges, 4 inch", "DH-040", 2900, 500, "pcs", "2 months"],
];
const th = "px-3 py-2 font-medium sm:px-4";
const td = "px-3 py-2.5 sm:px-4";

function StockScreen() {
  return (
    <div className={cn(box, "overflow-hidden")}>
      <table className="w-full text-[13px]">
        <thead className="bg-white/[0.03] text-left text-[11px] text-neutral-500">
          <tr>
            <th className={th}>Item</th>
            <th className={cn(th, "hidden sm:table-cell")}>SKU</th>
            <th className={cn(th, "text-right")}>On hand</th>
            <th className={cn(th, "hidden text-right sm:table-cell")}>Reorder at</th>
            <th className={cn(th, "text-right")}>Lasts</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {stock.map(([item, sku, left, reorder, unit, lasts]) => {
            const low = left < reorder;
            return (
              <tr key={item}>
                <td className={td}>{item}</td>
                <td className={cn(td, "hidden text-neutral-500 sm:table-cell")}>{sku}</td>
                <td className={cn(td, "text-right tabular-nums", low && "text-[#ff4d31]")}>
                  {left.toLocaleString("en-IN")} {unit}
                </td>
                <td
                  className={cn(
                    td,
                    "hidden text-right text-neutral-500 tabular-nums sm:table-cell",
                  )}
                >
                  {reorder.toLocaleString("en-IN")} {unit}
                </td>
                <td className={cn(td, "text-right", low ? "text-[#ff4d31]" : "text-neutral-400")}>
                  {lasts}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const owed: [name: string, invoice: string, amount: string, late: string][] = [
  ["Mehta Traders", "INV-1042", "₹52,400", "18 days"],
  ["Sunrise Retail", "INV-1051", "₹39,180", "9 days"],
  ["Global Mart", "INV-1060", "₹21,960", "4 days"],
];

function MoneyScreen() {
  return (
    <div className="space-y-3">
      <Figures
        items={[
          ["Came in, December", "₹1.18Cr", "+8% on November", "up"],
          ["Went out", "₹96.4L", "Suppliers ₹78L, payroll ₹18.4L"],
          ["To collect", "₹14.6L", "₹1.1L overdue", "late"],
        ]}
      />
      <div className={cn(box, "overflow-hidden")}>
        <table className="w-full text-[13px]">
          <thead className="bg-white/[0.03] text-left text-[11px] text-neutral-500">
            <tr>
              <th className={th}>Customer</th>
              <th className={cn(th, "hidden sm:table-cell")}>Invoice</th>
              <th className={cn(th, "text-right")}>Amount</th>
              <th className={cn(th, "text-right")}>Overdue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {owed.map(([name, invoice, amount, late]) => (
              <tr key={name}>
                <td className={td}>{name}</td>
                <td className={cn(td, "hidden text-neutral-500 sm:table-cell")}>{invoice}</td>
                <td className={cn(td, "text-right tabular-nums")}>{amount}</td>
                <td className={cn(td, "text-right text-[#ff4d31]")}>{late}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const requests: [who: string, what: string][] = [
  ["Neha Shah", "Leave on Friday"],
  ["Arjun Mehta", "Travel expense, ₹1,200"],
  ["December payroll", "46 people, ₹18.4L"],
];

function PeopleScreen() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <div className="space-y-3">
      <div className={cn(box, "p-3 sm:p-4")}>
        <p className="flex items-baseline justify-between gap-3 text-[13px]">
          <span className="font-medium">In today</span>
          <span className="text-neutral-400 tabular-nums">42 of 46, 3 on leave</span>
        </p>
        {/* one tick per person: in, on leave, not in yet */}
        <div aria-hidden className="mt-3 flex gap-[3px]">
          {Array.from({ length: 46 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-5 flex-1 rounded-[2px]",
                i < 42 ? "bg-white/50" : i < 45 ? "bg-[#ff4d31]/60" : "bg-white/10",
              )}
            />
          ))}
        </div>
      </div>
      <ul className={cn(box, "divide-y divide-white/10 text-[13px]")}>
        {requests.map(([who, what]) => (
          <li key={who} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
            <span className="min-w-0 flex-1">
              {who}
              <span className={cn("block", small)}>{what}</span>
            </span>
            <button
              type="button"
              className={act}
              disabled={done.includes(who)}
              onClick={() => setDone((d) => [...d, who])}
            >
              {done.includes(who) ? "Approved" : "Approve"}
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
            <span className="min-w-0 flex-1 text-[11px] leading-snug">
              <span className="flex justify-between text-neutral-500">
                WhatsApp <span>now</span>
              </span>
              <span className="block font-semibold">Rohan Kapoor</span>
              Need 200 m copper wire 2.5 mm, please send rate
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-5 text-2xl font-semibold tracking-tight">Hi, Meera</p>
      <div className="mt-4 rounded-2xl bg-[#ff4d31] p-4 text-white">
        <p className="text-xs">To collect</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">₹14,62,300</p>
        <p className="mt-0.5 text-xs text-white/80">₹1,13,540 overdue</p>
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
