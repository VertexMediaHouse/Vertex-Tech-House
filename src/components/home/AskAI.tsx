import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Check, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/Logo";
import { darkBand, h2, useStream } from "./ui";

/*
 * Black band: Ask AI answering from live data (pick a question to see its answer), then the voice
 * agent and the integrations. Answers are sample data.
 */

type Answer = {
  q: string;
  /** words in a typed question that pick this answer */
  match: RegExp;
  a: string;
  rows: [name: string, detail: string, pct: number][];
  next: string;
  action: string;
  done: string;
};

const answers: Answer[] = [
  {
    q: "Who hasn't paid this month?",
    match: /pa(id|y)|owe|due|invoice|money|late|collect/i,
    a: "Three customers owe $11,340. Mehta Traders is the furthest behind.",
    rows: [
      ["Mehta Traders", "$5,200, 18 days late", 100],
      ["Sunrise Retail", "$3,940, 9 days late", 76],
      ["Global Mart", "$2,200, 4 days late", 42],
    ],
    next: "I can remind all three on WhatsApp now.",
    action: "Send reminders",
    done: "Reminders sent",
  },
  {
    q: "Which ads brought buyers?",
    match: /ad|lead|buyer|campaign|market|google|meta|instagram/i,
    a: "Google search brought 14 of this month's 31 buyers, at the lowest cost each.",
    rows: [
      ["Google search", "14 buyers, $96 each", 100],
      ["Meta lead forms", "11 buyers, $132 each", 79],
      ["Instagram reels", "6 buyers, $210 each", 43],
    ],
    next: "Instagram costs twice as much per buyer. Move part of its budget to search?",
    action: "Draft the change",
    done: "Draft ready to review",
  },
  {
    q: "What should I reorder this week?",
    match: /stock|reorder|order|inventory|run out|supplier|item/i,
    a: "Two items run out before their next delivery. Copper wire can wait.",
    rows: [
      ["PVC pipe, 1 inch", "84 left, out on Friday", 100],
      ["Door hinges", "120 left, out in 9 days", 70],
      ["Copper wire", "310 m left, 3 weeks", 25],
    ],
    next: "I drafted orders for both with Shree Metals.",
    action: "Review orders",
    done: "Orders sent",
  },
];

// Integrations we've already built, with their icons in /assets/tools/.
const ring: [name: string, icon: string][] = [
  ["WhatsApp", "whatsapp.png"],
  ["Gmail", "gmail.png"],
  ["Google Ads", "google-ads.png"],
  ["Meta Ads", "facebook.png"],
  ["Instagram", "instagram.png"],
  ["Outlook", "outlook.jpg"],
  ["TallyPrime", "tallysolutions.com.png"],
  ["Google Business", "google-business.png"],
];

const wave = [30, 55, 40, 80, 60, 95, 45, 70, 100, 65, 85, 50, 75, 40, 90, 55, 35, 60, 30];

export function AskAI() {
  const [pick, setPick] = useState(0);
  const [asked, setAsked] = useState("");
  const [typed, setTyped] = useState("");
  const [miss, setMiss] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const ans = answers[pick];
  const panel = useRef<HTMLDivElement>(null);
  const seen = useInView(panel, { once: true, amount: 0.4 });
  // the answer types itself out, then the records and the next step appear
  const reply = useStream(ans.a, seen, 55);
  const reduce = useReducedMotion();

  const choose = (i: number, q = "") => {
    setPick(i);
    setAsked(q);
    setMiss(false);
  };
  const ask = (e: React.FormEvent) => {
    e.preventDefault();
    const q = typed.trim();
    if (!q) return;
    const i = answers.findIndex((x) => x.match.test(q));
    if (i === -1) return setMiss(true);
    choose(i, q);
    setTyped("");
  };

  return (
    <section id="ai" className={cn(darkBand, "scroll-mt-16")}>
      <div className="mx-auto max-w-7xl">
        <h2 className={h2}>Your business finally answers back</h2>

        <div className="mt-14 grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900/70 bg-[radial-gradient(ellipse_at_100%_100%,rgba(255,77,49,0.5),transparent_55%)] p-5 sm:p-8 lg:grid-cols-[1fr_1.25fr] lg:p-12">
          <div>
            <h3 className="max-w-[12ch] text-4xl leading-[1.05] font-medium tracking-[-0.045em] md:text-5xl">
              Ask AI, inside your dashboard
            </h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-400">
              It reads your live CRM and ERP data and shows the records behind every answer. Try
              one:
            </p>
            <div className="mt-6 flex flex-col items-start gap-2.5">
              {answers.map((x, i) => (
                <button
                  key={x.q}
                  type="button"
                  aria-pressed={pick === i}
                  onClick={() => choose(i)}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-left text-[15px] font-medium transition-colors",
                    pick === i
                      ? "border-white bg-white text-neutral-950"
                      : "border-white/15 bg-white/5 hover:bg-white/10",
                  )}
                >
                  {x.q}
                </button>
              ))}
            </div>
          </div>

          <div ref={panel} className="rounded-[1.75rem] border border-white/15 bg-white/10 p-1.5">
            <div className="rounded-[1.4rem] bg-white text-neutral-950">
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
                <p className="flex items-center gap-2 font-semibold">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ff4d31] text-white">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  Ask AI
                </p>
                <span className="text-xs text-neutral-500">Sample data</span>
              </div>
              <div className="space-y-4 p-5">
                <p className="sr-only" aria-live="polite">
                  {ans.a}
                </p>
                <p className="flex items-end justify-end gap-2">
                  <span className="max-w-[85%] rounded-2xl rounded-br-md bg-neutral-950 px-4 py-2.5 text-sm text-white">
                    {asked || ans.q}
                  </span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-neutral-200 text-neutral-600">
                    <User className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </p>
                <p aria-hidden className="min-h-[2lh] text-lg leading-snug font-medium">
                  {reply.shown}
                  {!reply.done && (
                    <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-[#ff4d31]" />
                  )}
                </p>
                <ul className="divide-y divide-neutral-200 rounded-2xl bg-neutral-100 px-4">
                  {ans.rows.map(([name, detail, pct], i) => (
                    <motion.li
                      key={`${pick}-${name}`}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={reply.done ? { opacity: 1, y: 0 } : undefined}
                      transition={{ delay: i * 0.12 }}
                      className="py-3"
                    >
                      <p className="flex flex-wrap justify-between gap-x-4 text-sm">
                        <span className="font-semibold">{name}</span>
                        <span className="text-neutral-600">{detail}</span>
                      </p>
                      <span className="mt-2 block h-1 rounded-full bg-neutral-200">
                        <motion.span
                          className={cn(
                            "block h-full rounded-full",
                            i === 0 ? "bg-[#ff4d31]" : "bg-neutral-950",
                          )}
                          initial={reduce ? false : { width: 0 }}
                          animate={reply.done ? { width: `${pct}%` } : undefined}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: "easeOut" }}
                          style={reduce ? { width: `${pct}%` } : undefined}
                        />
                      </span>
                    </motion.li>
                  ))}
                </ul>
                <div
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-3 text-sm transition-opacity duration-300",
                    !reply.done && "opacity-0",
                  )}
                >
                  <p className="text-neutral-700">{ans.next}</p>
                  <button
                    type="button"
                    disabled={done.includes(pick)}
                    onClick={() => setDone((d) => [...d, pick])}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4d31]/10 px-4 py-2 font-semibold text-[#d93b22] transition-colors hover:bg-[#ff4d31]/20 disabled:bg-green-100 disabled:text-green-800"
                  >
                    {done.includes(pick) && <Check className="h-4 w-4" aria-hidden />}
                    {done.includes(pick) ? ans.done : ans.action}
                  </button>
                </div>
                <form
                  onSubmit={ask}
                  className="flex items-center rounded-full border border-neutral-200 py-1.5 pr-1.5 pl-4 text-sm focus-within:border-neutral-400"
                >
                  <label htmlFor="ask-ai" className="sr-only">
                    Ask about sales, stock, money or people
                  </label>
                  <input
                    id="ask-ai"
                    value={typed}
                    onChange={(e) => {
                      setTyped(e.target.value);
                      setMiss(false);
                    }}
                    placeholder="Ask about sales, stock, money or people"
                    className="min-w-0 flex-1 bg-transparent text-neutral-950 outline-none placeholder:text-neutral-400"
                  />
                  <button
                    type="submit"
                    aria-label="Ask"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ff4d31] text-white transition-colors hover:bg-[#e8462c]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </button>
                </form>
                {miss && (
                  <p role="status" className="-mt-2 px-4 text-xs text-neutral-500">
                    This demo knows three topics: payments, ads and stock. Your own system answers
                    from all of your data.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <VoiceCard />

          <article className="relative flex flex-col overflow-hidden rounded-[2rem] bg-white bg-gradient-to-b from-[#ff4d31]/15 to-white to-70% p-6 text-neutral-950 sm:p-8">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(rgba(255,77,49,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,77,49,0.12)_1px,transparent_1px)] [mask-image:linear-gradient(black,transparent)] bg-[size:2.5rem_2.5rem]"
            />
            <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[19rem]">
              <span className="absolute -inset-[18%] rounded-full bg-white/50" />
              <span className="absolute inset-[14%] rounded-full border border-[#ff4d31]/20 bg-white/40" />
              <span className="absolute top-1/2 left-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff4d31] shadow-[0_12px_40px_-6px_rgba(255,77,49,0.8)]">
                <Logo className="h-9 w-9 brightness-0 invert" />
              </span>
              {ring.map(([name, icon], i) => {
                const a = (i / ring.length) * 2 * Math.PI - Math.PI / 2;
                return (
                  <span
                    key={name}
                    className="absolute flex w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-[11px] font-medium"
                    style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}
                  >
                    {/* each tool clicks into place around the hub, one after another */}
                    <motion.span
                      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ delay: i * 0.08, type: "spring", stiffness: 320, damping: 18 }}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md ring-1 ring-black/5 transition-transform hover:-translate-y-0.5"
                    >
                      <img
                        src={`/assets/tools/${icon}`}
                        alt=""
                        className="h-5 w-5 object-contain"
                      />
                    </motion.span>
                    {name}
                  </span>
                );
              })}
            </div>
            <h3 className="relative mt-8 text-2xl font-medium tracking-[-0.03em] md:text-3xl">
              Connected to the tools you keep
            </h3>
            <p className="relative mt-2 max-w-lg text-neutral-600">
              If it has an API, we connect it both ways: 99acres, MagicBricks, Razorpay, Outlook,
              Zoho and more.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

const chat: [text: string, cls: string][] = [
  ["Can I visit the two-bed flat this weekend?", "rounded-bl-md bg-white/10"],
  ["Saturday at 11 is open. Shall I book it?", "rounded-br-md bg-[#ff4d31]"],
];

/** The call plays out when the card scrolls into view: the timer runs and the messages arrive. */
function VoiceCard() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [secs, setSecs] = useState(84);
  useEffect(() => {
    if (!live || reduce) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [live, reduce]);
  const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  const arrive = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.6 },
          transition: {
            delay: 0.3 + i * 0.9,
            type: "spring" as const,
            stiffness: 260,
            damping: 22,
          },
        };

  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900/70 bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,77,49,0.3),transparent_55%)] p-6 sm:p-8">
      <div ref={ref} aria-hidden className="grid flex-1 items-center gap-6 sm:grid-cols-[auto_1fr]">
        <div className="mx-auto w-44 rounded-[2rem] border-[6px] border-neutral-700 bg-neutral-950 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,77,49,0.45),transparent_60%)] px-4 pt-3 pb-8 text-center">
          <div className="mx-auto h-4 w-16 rounded-full bg-black" />
          <span className="mx-auto mt-6 grid h-16 w-16 place-items-center rounded-full border-2 border-white/20 bg-neutral-800 text-lg font-semibold">
            RK
          </span>
          <p className="mt-3 font-semibold">Rohan Kapoor</p>
          <p className="text-xs text-neutral-400 tabular-nums">AI agent, {clock}</p>
          <div className="mt-5 flex h-10 items-center justify-center gap-[3px]">
            {wave.map((h, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-[#ff4d31]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-2.5 text-sm">
          {chat.map(([text, cls], i) => (
            <motion.p key={text} {...arrive(i)} className={cn("rounded-2xl px-4 py-3", cls)}>
              {text}
            </motion.p>
          ))}
          <motion.p
            {...arrive(2)}
            className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 font-medium text-neutral-950"
          >
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#ff4d31] text-white">
              <Calendar className="h-3.5 w-3.5" />
            </span>
            Visit booked, saved to the lead
          </motion.p>
        </div>
      </div>
      <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em] md:text-3xl">
        A voice agent that picks up every call
      </h3>
      <p className="mt-2 max-w-lg text-neutral-400">
        It answers, qualifies, books and calls back, day or night. The recording and the next step
        go straight into the CRM.
      </p>
    </article>
  );
}
