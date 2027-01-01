import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Box,
  Building2,
  Check,
  ClipboardList,
  CreditCard,
  Factory,
  FlaskConical,
  GraduationCap,
  MapPin,
  Phone,
  Receipt,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { darkBand, h2, lede } from "./ui";
import { DrawTile } from "@/components/site/DrawTile";

/*
 * Black band: pick an industry, see what we'd build for it, one sample record, and how a job
 * moves through the system. Everything in the panels is sample data.
 */

type Industry = {
  name: string;
  icon: React.ElementType;
  title: string;
  body: string;
  covers: [string, string, string];
  record: { title: string; meta: string; stages: [label: string, sub: string, pct: number][] };
  note: string;
  flow: [React.ElementType, string][];
};

const industries: Industry[] = [
  {
    name: "Manufacturing",
    icon: Factory,
    title: "Know what's on the floor without walking it",
    body: "Orders sit in WhatsApp, stock sits in a register, and nobody knows what will be late until it is. We connect the order, the material, the machine and the dispatch.",
    covers: [
      "Raw stock and bill of materials",
      "Work orders and quality checks",
      "Purchase, dispatch and billing",
    ],
    record: {
      title: "Work order 1182",
      meta: "120 cabinets",
      stages: [
        ["Material", "Ready", 100],
        ["Cutting", "64%", 64],
        ["Assembly", "38%", 38],
        ["Dispatch", "Friday", 12],
      ],
    },
    note: "Assembly may finish a day late. Move two people over?",
    flow: [
      [ShoppingCart, "Order confirmed"],
      [Box, "Material reserved"],
      [Factory, "Work order runs"],
      [Check, "Quality checked"],
      [Truck, "Dispatched and billed"],
    ],
  },
  {
    name: "Real estate",
    icon: Building2,
    title: "Every enquiry gets a call back the same hour",
    body: "Leads come from portals, ads and walk-ins, and plenty are never called back. We put every enquiry in one place, give it an owner, and track it from site visit to booking.",
    covers: [
      "Leads from portals, ads and WhatsApp",
      "Site visits, follow-ups and bookings",
      "Inventory, payments and broker commission",
    ],
    record: {
      title: "Skyline Towers, Wing B",
      meta: "48 flats",
      stages: [
        ["Enquiries", "212", 100],
        ["Site visits", "86", 41],
        ["Negotiating", "19", 22],
        ["Booked", "11", 12],
      ],
    },
    note: "14 enquiries from Saturday haven't had a call. Give them to Arjun?",
    flow: [
      [Phone, "Enquiry comes in"],
      [UserCheck, "Agent assigned"],
      [MapPin, "Site visit"],
      [ClipboardList, "Flat booked"],
      [CreditCard, "Payments tracked"],
    ],
  },
  {
    name: "Retail",
    icon: Store,
    title: "Every store's stock and sales on one screen",
    body: "Each store keeps its own stock sheet, so you learn an item is gone when a customer asks for it. We tie billing, stock and purchasing together across stores.",
    covers: [
      "Billing and stock across stores",
      "Purchase orders and supplier dues",
      "Customers, offers and loyalty",
    ],
    record: {
      title: "Sales today",
      meta: "4 stores",
      stages: [
        ["C.G. Road", "$3,420", 82],
        ["Satellite", "$2,670", 64],
        ["Bopal", "$1,960", 47],
        ["Navrangpura", "$1,250", 30],
      ],
    },
    note: "Bopal is out of size M denims. Move 20 over from Satellite?",
    flow: [
      [ShoppingBag, "Sale billed"],
      [Box, "Stock updated"],
      [ClipboardList, "Reorder drafted"],
      [CreditCard, "Supplier paid"],
      [BookOpen, "Books closed"],
    ],
  },
  {
    name: "Pharma",
    icon: FlaskConical,
    title: "Batches, expiry and audits without the registers",
    body: "Batch numbers, expiry dates and test reports live in files and registers, so every audit is a scramble. We track each batch from raw material to the distributor.",
    covers: [
      "Batch and expiry tracking",
      "QC tests and an audit trail",
      "Distributor orders and returns",
    ],
    record: {
      title: "Batch PX-2207",
      meta: "Paracetamol 500 mg",
      stages: [
        ["Material", "Released", 100],
        ["Production", "72%", 72],
        ["QC testing", "40%", 40],
        ["Release", "Monday", 12],
      ],
    },
    note: "Batch PX-2189 expires in 60 days at two distributors. Send a return notice?",
    flow: [
      [Box, "Material received"],
      [FlaskConical, "Batch produced"],
      [BadgeCheck, "QC approved"],
      [Truck, "Shipped to distributor"],
      [ClipboardList, "Expiry watched"],
    ],
  },
  {
    name: "Logistics",
    icon: Truck,
    title: "Know where every shipment is before the customer asks",
    body: "Drivers phone in updates, proof of delivery arrives on WhatsApp, and billing waits for paperwork. We connect the booking, the trip, the proof and the invoice.",
    covers: [
      "Bookings, trips and drivers",
      "Live status and proof of delivery",
      "Freight billing and payments",
    ],
    record: {
      title: "Trip AHM to MUM 0418",
      meta: "12 consignments",
      stages: [
        ["Loaded", "Done", 100],
        ["In transit", "68%", 68],
        ["Delivered", "5 of 12", 42],
        ["Invoiced", "Pending", 12],
      ],
    },
    note: "Truck GJ01 is 3 hours behind. Tell the two Mumbai customers?",
    flow: [
      [ClipboardList, "Booking made"],
      [Truck, "Truck assigned"],
      [MapPin, "In transit"],
      [Check, "Delivered"],
      [Receipt, "Invoiced"],
    ],
  },
  {
    name: "Education",
    icon: GraduationCap,
    title: "Admissions, fees and attendance in one place",
    body: "Enquiries sit in a notebook, fees in a spreadsheet and attendance on paper. We connect the enquiry to admission, fees, classes and updates for parents.",
    covers: [
      "Enquiries and admissions",
      "Fees, receipts and reminders",
      "Attendance, timetable and parent updates",
    ],
    record: {
      title: "Admissions 2027",
      meta: "320 seats",
      stages: [
        ["Enquiries", "640", 100],
        ["Applied", "410", 64],
        ["Admitted", "268", 42],
        ["Fees paid", "211", 33],
      ],
    },
    note: "38 parents haven't paid the second term fee. Send a WhatsApp reminder?",
    flow: [
      [Phone, "Enquiry"],
      [Users, "Counselling"],
      [UserCheck, "Admission"],
      [CreditCard, "Fees paid"],
      [GraduationCap, "Classes start"],
    ],
  },
];

const fills = ["bg-neutral-950", "bg-[#ff4d31]", "bg-[#ff4d31]/60", "bg-[#ff4d31]/30"];
const ease = [0.22, 1, 0.36, 1] as const;

export function Industries() {
  const [active, setActive] = useState(0);
  // 1 = moving right through the list, -1 = left; new content slides in from that side.
  // 0 until the first pick, so the panel renders in place on page load.
  const [dir, setDir] = useState(0);
  const still = useReducedMotion() || dir === 0;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = industries.length;
  const go = (i: number, focus = false) => {
    const next = (i + n) % n;
    setDir(i > active ? 1 : -1);
    setActive(next);
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    if (focus) tabs.current[next]?.focus();
  };
  const ind = industries[active];
  const enter = (delay: number) => ({
    initial: still ? false : { opacity: 0, x: dir * 32 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, delay, ease },
  });

  return (
    <section id="industries" className={cn(darkBand, "scroll-mt-16")}>
      <div className="mx-auto max-w-7xl">
        <h2 className={h2}>Built for how your industry runs</h2>
        <p className={lede}>Pick yours to see what we'd build and how a job moves through it.</p>

        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Previous industry"
            onClick={() => go(active - 1)}
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-neutral-900 transition-colors hover:bg-neutral-800 sm:grid"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div
            role="tablist"
            aria-label="Industries"
            className="flex min-w-0 gap-1 overflow-x-auto rounded-full border border-white/15 bg-neutral-900 p-1 [scrollbar-width:none]"
          >
            {industries.map((x, i) => (
              <button
                key={x.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`ind-tab-${i}`}
                aria-selected={i === active}
                aria-controls="ind-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") go(active + 1, true);
                  if (e.key === "ArrowLeft") go(active - 1, true);
                }}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap text-neutral-300 transition-colors hover:text-white",
                  i === active &&
                    "bg-[#ff4d31] text-white shadow-[0_8px_24px_-8px_rgba(255,77,49,0.8)]",
                )}
              >
                <x.icon className="h-4 w-4" aria-hidden />
                {x.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next industry"
            onClick={() => go(active + 1)}
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-neutral-900 transition-colors hover:bg-neutral-800 sm:grid"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          id="ind-panel"
          role="tabpanel"
          aria-labelledby={`ind-tab-${active}`}
          className="mt-6 rounded-[2rem] border border-white/10 bg-neutral-900/70 p-3"
        >
          <div key={ind.name} className="grid gap-6 lg:grid-cols-2">
            <motion.div className="p-4 sm:p-6 lg:p-8" {...enter(0)}>
              <h3 className="max-w-md text-3xl leading-[1.08] font-medium tracking-[-0.04em] text-balance md:text-[2.75rem]">
                {ind.title}
              </h3>
              <p className="mt-4 max-w-lg leading-relaxed text-neutral-400">{ind.body}</p>
              <ul className="mt-8 max-w-lg divide-y divide-white/10 border-t border-white/10">
                {ind.covers.map((c) => (
                  <li key={c} className="flex items-center gap-3 py-3.5 text-[15px] font-medium">
                    <Check className="h-4 w-4 shrink-0 text-[#ff4d31]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              {...enter(0.08)}
              className="flex flex-col justify-center gap-3 rounded-[1.5rem] bg-[radial-gradient(ellipse_at_70%_100%,rgba(255,77,49,0.7),rgba(255,77,49,0.12)_55%,transparent_80%)] p-4 sm:p-8"
            >
              <figure className="rounded-2xl bg-white p-4 text-neutral-950 sm:p-5">
                <figcaption className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{ind.record.title}</span>
                  <span className="text-sm text-neutral-500">{ind.record.meta}</span>
                </figcaption>
                <ul className="mt-4 grid grid-cols-4 gap-2">
                  {ind.record.stages.map(([l, sub, pct], i) => (
                    <li key={l}>
                      <span className="flex h-24 items-end overflow-hidden rounded-xl bg-neutral-100 sm:h-28">
                        <motion.span
                          className={cn("block w-full rounded-xl", fills[i])}
                          initial={still ? false : { height: 0 }}
                          animate={{ height: `${pct}%` }}
                          transition={{ duration: 0.7, delay: 0.25 + i * 0.07, ease }}
                        />
                      </span>
                      <span className="mt-2 block truncate text-[13px] font-semibold">{l}</span>
                      <span className="block text-xs text-neutral-500">{sub}</span>
                    </li>
                  ))}
                </ul>
              </figure>
              <p className="flex items-center gap-3 rounded-2xl bg-black/80 p-3 text-sm font-medium">
                <DrawTile className="grid h-8 w-8 shrink-0 place-items-center rounded-lg tile-cream">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </DrawTile>
                {ind.note}
              </p>
            </motion.div>
          </div>

          <Flow key={active} steps={ind.flow} />
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">Screens show sample data.</p>
      </div>
    </section>
  );
}

/** How a job moves through the system. Steps light up one by one while the list is on screen. */
function Flow({ steps }: { steps: Industry["flow"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    // one extra tick so the finished flow holds for a beat before it starts again
    const id = setInterval(() => setAt((v) => (v + 1) % (steps.length + 2)), 1000);
    return () => clearInterval(id);
  }, [inView, reduce, steps.length]);
  const lit = reduce ? steps.length : at;

  return (
    <ol
      ref={ref}
      className="mt-3 grid grid-cols-1 gap-4 px-4 pt-6 pb-5 sm:grid-cols-5 sm:gap-2 sm:px-6 lg:px-8"
    >
      {steps.map(([Icon, step], i) => (
        <li key={step} className="flex items-center gap-3 sm:flex-col sm:items-start">
          <span className="flex w-full items-center gap-2 max-sm:w-auto">
            <span
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                i < lit
                  ? "border-[#ff4d31] bg-[#ff4d31] text-white"
                  : "border-[#ff4d31]/40 bg-[#ff4d31]/15 text-[#ff4d31]",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="hidden h-px flex-1 bg-[#ff4d31]/25 sm:block">
                <span
                  className="block h-full bg-[#ff4d31] transition-[width] duration-700 ease-out"
                  style={{ width: i < lit - 1 ? "100%" : "0%" }}
                />
              </span>
            )}
          </span>
          <span
            className={cn(
              "text-sm font-medium transition-colors duration-300",
              i < lit ? "text-white" : "text-neutral-400",
            )}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
