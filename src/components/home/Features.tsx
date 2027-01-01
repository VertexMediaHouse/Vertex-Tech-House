import { useEffect, useRef, useState } from "react";
import type * as React from "react";
import { cn } from "@/lib/utils";
import { ClientMarquee } from "./Clients";
import { lightBand } from "./ui";
import { DrawTile } from "@/components/site/DrawTile";

/*
 * Light band under the hero: who we've built for, then "Features that fit how you earn" with a
 * service / product switch. Copied from the "Features by business type" design file. Its styles
 * live under `.fx` in styles.css, and its loops are CSS animations that switch off for reduced motion.
 */

const paths = {
  ok: "M5 12.5l4.5 4.5L19 7.5",
  chat: "M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1zM9 11h6M9 14h4",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  cash: "M3 7h15a3 3 0 013 3v7a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7l11-3v3M16 13h2",
  cart: "M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01",
  trk: "M2 6h12v11H2zM14 10h4l4 4v3h-8M6 19.5a2 2 0 100-4 2 2 0 000 4zM18 19.5a2 2 0 100-4 2 2 0 000 4z",
  ppl: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 4.5a3.5 3.5 0 010 6.5M18 14.5c2 .8 3.5 2.8 3.5 5.5",
  fac: "M3 20V10l6 4v-4l6 4V5h5v15zM8 17h.01M12 17h.01M16 17h.01",
  pipe: "M4 5h16l-6 7v5l-4 2v-7z",
  call: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z",
  book: "M5 4h14v16H5zM9 4v16M12 9h4M12 13h4",
};

function I({ n, style }: { n: keyof typeof paths; style?: React.CSSProperties }) {
  return (
    <svg className="i" viewBox="0 0 24 24" style={style} aria-hidden>
      <path d={paths[n]} />
    </svg>
  );
}

function Spark({ size = 18, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={style} aria-hidden>
      <path
        d="M10 2l2.2 6.8L19 11l-6.8 2.2L10 20l-2.2-6.8L1 11l6.8-2.2zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Illustrated team avatars from the design file. */
const faces: Record<string, React.ReactNode> = {
  a2: (
    <>
      <rect width="40" height="40" fill="#c9d6ea" />
      <path d="M5 42c0-9 7-12 15-12s15 3 15 12z" fill="#23304a" />
      <path d="M17 24h6v8a3 3 0 01-6 0z" fill="#9a603d" />
      <ellipse cx="20" cy="18.5" rx="7" ry="8.5" fill="#b47850" />
      <path
        d="M12.5 17c-1-8 3-11 8-11s8 3 7 11c-1-4-3-5-7-5s-7 1-8 5zM14 22c1 6 11 6 12 0 0 7-3 7.5-6 7.5S14 29 14 22z"
        fill="#1a1211"
      />
    </>
  ),
  a3: (
    <>
      <rect width="40" height="40" fill="#f0dcae" />
      <path d="M5 42c0-9 7-12 15-12s15 3 15 12z" fill="#0c0a0a" />
      <path d="M17 24h6v8a3 3 0 01-6 0z" fill="#c98f6c" />
      <ellipse cx="20" cy="18.5" rx="7" ry="8.5" fill="#e0aa86" />
      <path d="M12.5 18c-2-9 3-12 8-12 6 0 9 4 7 12-1-3-2-5-4-6-3 2-8 1-11 6z" fill="#3b2418" />
    </>
  ),
  a4: (
    <>
      <rect width="40" height="40" fill="#d9e6d3" />
      <path d="M12 34c-5-14-3-28 8-28s13 14 8 28z" fill="#17100f" />
      <path d="M6 42c0-9 6-11 14-11s14 2 14 11z" fill="#e8e2df" />
      <path d="M17 24h6v8a3 3 0 01-6 0z" fill="#8f5a3a" />
      <ellipse cx="20" cy="19" rx="6.5" ry="8" fill="#a86d48" />
      <path d="M13 19c0-6 3-8 7-8s7 2 7 8c1-7-2-11-7-11s-8 4-7 11z" fill="#17100f" />
    </>
  ),
};

function Av({ n, size }: { n: keyof typeof faces; size?: number }) {
  return (
    <svg
      className="av"
      viewBox="0 0 40 40"
      style={size ? { width: size, height: size } : undefined}
      aria-hidden
    >
      {faces[n]}
    </svg>
  );
}

/** Where the card sits in the tab's story, e.g. "01 Enquiry". */
function Step({ n }: { n: string }) {
  return <span className="stp">{n}</span>;
}

function Tx({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <div className="tx">
      <Step n={step} />
      <h3>{title}</h3>
      {children}
    </div>
  );
}

const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...s });

const KINDS = {
  service: {
    label: "Service business",
    icon: "ppl",
    who: "Agencies, consultants, clinics, contractors and anyone who sells skill or time.",
    story: "Follow one client, Nova Pharma, from first enquiry to profit.",
  },
  product: {
    label: "Product business",
    icon: "box",
    who: "Manufacturers, distributors, shops and anyone who makes, stocks or sells goods.",
    story: "Follow one order, 120 steel cabinets for Global Mart, from order to margin.",
  },
} as const;
type Kind = keyof typeof KINDS;

const BOTH: [keyof typeof paths | "ai", string][] = [
  ["pipe", "CRM"],
  ["cash", "Invoices and accounts"],
  ["ppl", "Payroll and leave"],
  ["ai", "Ask AI"],
  ["call", "Voice agent"],
  ["book", "Reports"],
];

export function Features() {
  const [kind, setKind] = useState<Kind>("service");
  const ref = useRef<HTMLElement>(null);
  // Each card plays its motion once when it scrolls into view (.play unpauses it in styles.css),
  // then replays on hover once the last run has finished.
  useEffect(() => {
    const cards = ref.current?.querySelectorAll<HTMLElement>(".c");
    if (!cards) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("play");
          io.unobserve(e.target);
        }),
      { threshold: 0.4 },
    );
    const replay = (e: Event) => {
      const anims = (e.currentTarget as HTMLElement).getAnimations({ subtree: true });
      if (anims.some((a) => a.playState === "running")) return;
      anims.forEach((a) => {
        a.currentTime = 0;
        a.play();
      });
    };
    cards.forEach((c) => {
      io.observe(c);
      c.addEventListener("pointerenter", replay);
    });
    return () => {
      io.disconnect();
      cards.forEach((c) => c.removeEventListener("pointerenter", replay));
    };
  }, [kind]);
  return (
    <section
      ref={ref}
      id="system"
      className={cn(
        lightBand,
        "fx scroll-mt-24 bg-[linear-gradient(var(--color-cream-50)_280px,var(--color-cream-100)_540px)] pt-10 md:pt-12 dark:bg-none dark:bg-neutral-900",
      )}
    >
      <ClientMarquee caption="Businesses we've built for. The dashboard above shows sample data; try its menu." />

      <div className="mx-auto mt-24 max-w-7xl md:mt-32">
        <div className="text-center">
          <h2 className="text-[clamp(34px,4.4vw,58px)] leading-[1.03] font-medium tracking-[-0.035em] text-balance text-[#0c0a0a] dark:text-white">
            Features that fit how you earn
          </h2>
          <p className="mx-auto mt-4 max-w-[780px] text-[19px] text-[#5d5553] dark:text-neutral-400">
            A business that sells time runs differently from one that sells goods. Pick yours.
          </p>
          <div
            className="itbs"
            role="group"
            aria-label="Business type"
            style={{
              display: "inline-flex",
              maxWidth: "100%",
              marginTop: 30,
              background: "#fff",
              boxShadow: "0 0 0 1px #e7ddcf, 0 20px 40px -28px #5c2012",
            }}
          >
            {(Object.keys(KINDS) as Kind[]).map((k) => (
              <button
                key={k}
                type="button"
                className="itb"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                style={{
                  minHeight: 56,
                  padding: "0 clamp(11px, 2vw, 28px)",
                  fontSize: "clamp(14px, 1.3vw, 17px)",
                  color: kind === k ? "#000" : "#5d5553",
                }}
              >
                <I n={KINDS[k].icon} style={{ width: 20, height: 20 }} />
                {KINDS[k].label}
              </button>
            ))}
          </div>
          <p className="mx-auto mt-4 text-base text-[#5d5553] dark:text-neutral-400">
            {KINDS[kind].who}
          </p>
          <p className="mx-auto mt-1 mb-10 text-base font-medium text-[#0c0a0a] dark:text-white">
            {KINDS[kind].story}
          </p>
        </div>

        {kind === "service" ? <ServiceBento /> : <ProductBento />}

        <div className="col" style={{ alignItems: "center", gap: 18, marginTop: 52 }}>
          <b className="text-lg text-[#0c0a0a] dark:text-white">Included in both</b>
          <div className="row" style={{ flexWrap: "wrap", justifyContent: "center" }}>
            {BOTH.map(([icon, label]) => (
              <span
                key={label}
                className="row"
                style={{
                  gap: 9,
                  padding: "8px 18px 8px 8px",
                  borderRadius: 99,
                  background: "#fff",
                  color: "#0c0a0a",
                  boxShadow: "0 0 0 1px #e7ddcf",
                  fontWeight: 500,
                  fontSize: 16,
                }}
              >
                <DrawTile className="tile" style={{ borderRadius: "50%" }}>
                  {icon === "ai" ? (
                    <Spark size={16} />
                  ) : (
                    <I n={icon} style={{ width: 16, height: 16 }} />
                  )}
                </DrawTile>
                {label}
              </span>
            ))}
          </div>
          <p className="text-sm text-[#6b6361] dark:text-neutral-400">Screens show sample data.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- shared card parts ---------- */

function Track({
  w,
  color,
  g = "",
  bg = "#f1ebe2",
}: {
  w: string;
  color: string;
  g?: string;
  bg?: string;
}) {
  return (
    <div style={{ height: 9, borderRadius: 9, background: bg, marginTop: 8 }}>
      <div
        className={`gx ${g}`}
        style={{ height: "100%", width: w, borderRadius: 9, background: color }}
      />
    </div>
  );
}

/** Chip that floats over a card's art. */
function Chip({
  v,
  style,
  children,
}: {
  v: string;
  style: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div className={`fl row ${v}`} style={abs({ fontWeight: 500, ...style })}>
      {children}
    </div>
  );
}

/** Wide s8 card: a board that fades out, with an AI prompt bar over it. */
function BoardCard({
  step,
  icon,
  board,
  prompt,
  cta,
  title,
  text,
  children,
}: {
  step: string;
  icon: keyof typeof paths;
  board: string;
  prompt: string;
  cta: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  const fade = "linear-gradient(#000 56%, #0000 88%)";
  return (
    <div className="c s8" style={{ background: "linear-gradient(#ebe4d8, #fff 72%)" }}>
      <div className="art" style={{ height: 300 }} aria-hidden>
        <div
          className="fl"
          style={abs({
            left: "6%",
            right: "6%",
            top: 28,
            height: 280,
            borderRadius: "26px 26px 0 0",
            padding: "18px 20px",
            WebkitMask: fade,
            mask: fade,
          })}
        >
          <div className="row sb">
            <div className="row">
              <DrawTile className="tile">
                <I n={icon} />
              </DrawTile>
              <b style={{ fontSize: 18, letterSpacing: "-.02em" }}>{board}</b>
            </div>
            <span className="avs hd">
              <Av n="a3" />
              <Av n="a4" />
              <Av n="a2" />
            </span>
          </div>
          {children}
        </div>
        <div
          style={abs({
            left: "50%",
            bottom: 14,
            width: 500,
            maxWidth: "90%",
            transform: "translateX(-50%)",
            padding: 7,
            borderRadius: 99,
            background: "#0c0a0a14",
            boxShadow: "0 26px 40px -22px #3a2a1d",
          })}
        >
          <div
            className="row sb"
            style={{
              background: "#fff",
              borderRadius: 99,
              padding: "6px 6px 6px 20px",
              minHeight: 54,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            <span className="row">
              <Spark size={19} style={{ color: "#ff4d31", flex: "none" }} />
              <span className="ty">{prompt}</span>
            </span>
            <span
              className="btn pri hd pr"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 15 }}
            >
              {cta}
            </span>
          </div>
        </div>
      </div>
      <Tx step={step} title={title}>
        <p style={{ maxWidth: 560 }}>{text}</p>
      </Tx>
    </div>
  );
}

/** Dark s4 card with a floating phone. */
function PhoneCard({
  step,
  title,
  text,
  children,
}: {
  step: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  const fade = "linear-gradient(#000 86%, #0000)";
  return (
    <div
      className="c s4 dk"
      style={{
        background: "radial-gradient(90% 60% at 50% 30%, #3b2d23, #17120e 60%, #0c0a0a 85%)",
        color: "#fff",
        borderColor: "#0c0a0a",
      }}
    >
      <div
        className="art"
        style={{ height: 300, overflow: "hidden", WebkitMask: fade, mask: fade }}
        aria-hidden
      >
        <div className="ph ft" style={abs({ left: "50%", top: 30, width: 262, marginLeft: -131 })}>
          <div
            className="sc"
            style={{
              height: 480,
              padding: "46px 16px 0",
              color: "#fff",
              background: "linear-gradient(#33190f, #150e0c 55%)",
            }}
          >
            <span className="isl" />
            {children}
          </div>
        </div>
      </div>
      <Tx step={step} title={title}>
        <p style={{ color: "#d9d2d0" }}>{text}</p>
      </Tx>
    </div>
  );
}

/** Cream s5 card with a tilted black panel. */
function CreamCard({
  step,
  title,
  text,
  children,
}: {
  step: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="c s5"
      style={{
        background: "linear-gradient(120deg, #f6efe4, #ede2d2)",
        color: "#0c0a0a",
        minHeight: 296,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        style={abs({ left: -40, top: -60, height: 430, opacity: 0.12, color: "#ff4d31" })}
      >
        <path
          d="M4 3h8l8 9-8 9H4l7-9z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ padding: "24px 26px 170px", position: "relative", maxWidth: 400 }}>
        <Step n={step} />
        <h3>{title}</h3>
        <p style={{ marginTop: 8, fontSize: 16, color: "#5d5553" }}>{text}</p>
      </div>
      <div
        className="ft"
        aria-hidden
        style={abs({
          right: -14,
          bottom: 4,
          width: "80%",
          transform: "rotate(-4deg)",
          background: "#0c0a0a",
          color: "#fff",
          borderRadius: 24,
          padding: "20px 34px 22px 22px",
          boxShadow: "0 30px 50px -24px #2a1d12",
        })}
      >
        {children}
      </div>
    </div>
  );
}

/** s7 card: copy on the left, a report panel on the right. */
function SplitCard({
  step,
  title,
  text,
  panel,
  children,
}: {
  step: string;
  title: string;
  text: string;
  panel: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="c s7"
      style={{ background: "linear-gradient(120deg, #fff 30%, #f1e4d1)", minHeight: 296 }}
    >
      <div
        className="sp"
        style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 20, flex: 1 }}
      >
        <div style={{ padding: "24px 0 20px 26px" }}>
          <Step n={step} />
          <h3>{title}</h3>
          <p style={{ marginTop: 8, color: "#5d5553", fontSize: 16 }}>{text}</p>
        </div>
        <div
          className="fl"
          aria-hidden
          style={{
            margin: "26px 26px 0 0",
            borderRadius: "24px 24px 0 0",
            padding: "22px 24px",
            fontSize: 15,
          }}
        >
          <b style={{ fontSize: 16 }}>{panel}</b>
          {children}
        </div>
      </div>
    </div>
  );
}

const tint = (from: string, stop = "66%") => ({
  background: `linear-gradient(${from}, #fff ${stop})`,
});

/* ---------- service business ---------- */

const SLOTS: (null | [label: string, v: string, bg: string])[] = [
  ["Kickoff", "v1", "#ff4d31"],
  null,
  null,
  ["Call", "v4", "#0c0a0a"],
  null,
  null,
  null,
  ["Review", "v3", "#ffc9b8"],
  null,
  null,
  null,
  ["Visit", "v2", "#0c0a0a"],
  null,
  null,
  ["Pitch", "v5", "#ff4d31"],
  ["Call", "v3", "#0c0a0a"],
  null,
  null,
  ["Chat", "v2", "#ffc9b8"],
  null,
];

const PHASES: [name: string, left: string, width: string, color: string, g: string][] = [
  ["Discovery", "0%", "24%", "#0c0a0a", ""],
  ["Design", "18%", "34%", "#ff4d31", "g2"],
  ["Build", "44%", "38%", "#ff8f77", "g3"],
  ["Handover", "80%", "18%", "#ffc9b8", "g3"],
];

const HOURS: [color: string, dash: string, offset: number, hours: string, label: string][] = [
  ["#ff4d31", "130 134", 0, "226 hours", "Billed"],
  ["#0c0a0a", "62 202", -144, "120 hours", "Fixed fee"],
  ["#ffb39f", "30 234", -220, "66 hours", "Not billed"],
];

const okPill: React.CSSProperties = {
  gap: 6,
  borderRadius: 99,
  padding: "7px 12px 7px 9px",
  fontSize: 14,
  fontWeight: 500,
  background: "#ffffff1f",
};

function ServiceBento() {
  return (
    <div className="bento">
      <div className="c s4" style={tint("#f1e4d1")}>
        <div className="art" aria-hidden>
          <div
            className="v3"
            style={abs({
              left: "50%",
              top: 162,
              width: 250,
              marginLeft: -125,
              height: 96,
              background: "linear-gradient(#ff4d3126, #ff4d3100)",
              clipPath: "polygon(24% 0, 76% 0, 100% 100%, 0 100%)",
            })}
          />
          <Chip
            v="v1"
            style={{ left: "50%", top: 44, width: 264, marginLeft: -132, padding: "9px 12px" }}
          >
            <span className="tile">
              <I n="mail" />
            </span>
            <span style={{ flex: 1 }}>New enquiry, Nova Pharma</span>
          </Chip>
          <div
            className="btn pri sh v2"
            style={abs({ left: "50%", top: 126, width: 250, marginLeft: -125, padding: 0 })}
          >
            <Spark />
            Matched to the right expert
          </div>
          <Chip
            v="v3"
            style={{
              left: "6%",
              top: 202,
              padding: "9px 14px 9px 10px",
              transform: "rotate(-6deg)",
            }}
          >
            <Av n="a4" size={24} />
            Neha takes it
          </Chip>
          <Chip
            v="v4"
            style={{
              right: "6%",
              top: 238,
              padding: "9px 14px 9px 10px",
              transform: "rotate(5deg)",
            }}
          >
            <span style={{ color: "#14915a", display: "grid" }}>
              <I n="cal" />
            </span>
            Call booked, 11:00
          </Chip>
        </div>
        <Tx step="01 Enquiry" title="Every enquiry finds its owner">
          <p>Scored, matched to a skill and booked for a call, before a competitor replies.</p>
        </Tx>
      </div>

      <div className="c s4" style={tint("#f3ede4")}>
        <div className="art" aria-hidden>
          <div
            className="fl v1"
            style={abs({
              left: "50%",
              top: 28,
              width: 250,
              marginLeft: -125,
              padding: 20,
              borderRadius: 20,
              height: 246,
            })}
          >
            <b style={{ fontSize: 16 }}>Proposal, Nova Pharma</b>
            {["100%", "88%", "62%"].map((w) => (
              <div
                key={w}
                style={{
                  height: 8,
                  width: w,
                  borderRadius: 9,
                  background: "#ebe4d9",
                  marginTop: 9,
                }}
              />
            ))}
            <div className="row sb" style={{ marginTop: 18 }}>
              <span style={{ color: "#5d5553" }}>Total</span>
              <b className="num" style={{ fontSize: 20 }}>
                ₹4,80,000
              </b>
            </div>
            <svg
              viewBox="0 0 200 60"
              style={{ display: "block", width: 170, marginTop: 10 }}
              fill="none"
              stroke="#1f3f9c"
              strokeWidth={3}
              strokeLinecap="round"
            >
              <path
                className="arc"
                pathLength={264}
                strokeDasharray="264 264"
                style={{ "--d": "264 264" } as React.CSSProperties}
                d="M6 44C22 6 34 4 30 30S20 56 38 34s18-22 20-4 10 14 20-4 16-14 16 2 12 12 24-6 18-8 20 2 20 8 44-8"
              />
            </svg>
            <div style={{ borderTop: "1px solid #ddd3c5" }} />
          </div>
          <Chip
            v="v3"
            style={{ left: "5%", top: 96, padding: "9px 14px", transform: "rotate(-5deg)" }}
          >
            Opened twice
          </Chip>
          <div
            className="row v5"
            style={abs({
              right: "5%",
              top: 206,
              padding: "10px 15px",
              borderRadius: 16,
              fontSize: 14,
              fontWeight: 600,
              background: "#14915a",
              color: "#fff",
              transform: "rotate(4deg)",
            })}
          >
            <I n="ok" style={{ width: 16, height: 16 }} />
            Signed
          </div>
        </div>
        <Tx step="02 Proposal" title="Proposals you can watch land">
          <p>Send, see when it is opened, and get it signed on the same page.</p>
        </Tx>
      </div>

      <div className="c s4" style={tint("#ebe4d8")}>
        <div className="art" aria-hidden>
          <div
            className="fl"
            style={abs({ left: "6%", right: "6%", top: 28, padding: 16, borderRadius: 22 })}
          >
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 6 }}
            >
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
                <span
                  key={d}
                  style={{ textAlign: "center", fontSize: 13, color: "#5d5553", paddingBottom: 2 }}
                >
                  {d}
                </span>
              ))}
              {SLOTS.map((s, i) => (
                <div key={i} style={{ height: 42, borderRadius: 11, background: "#f4efe7" }}>
                  {s && (
                    <div
                      className={s[1]}
                      style={{
                        height: "100%",
                        borderRadius: 11,
                        background: s[2],
                        color: s[2] === "#0c0a0a" ? "#fff" : "#000",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                        fontWeight: 600,
                        lineHeight: 1.1,
                      }}
                    >
                      {s[0]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Chip
            v="v5"
            style={{ right: "5%", top: 228, padding: "9px 14px", transform: "rotate(4deg)" }}
          >
            Nova Pharma booked Monday
          </Chip>
        </div>
        <Tx step="03 Kickoff" title="A calendar that fills itself">
          <p>Clients book the free slot, and the right team member gets it.</p>
        </Tx>
      </div>

      <BoardCard
        step="04 Delivery"
        icon="cal"
        board="Website for Nova Pharma"
        prompt="Write Nova Pharma's weekly update"
        cta="Send it"
        title="Projects that never go quiet"
        text="Every phase, owner and deadline in one timeline, and the client update written before they ask."
      >
        <div
          style={{
            marginTop: 16,
            background: "#f7f3ed",
            borderRadius: 18,
            padding: "14px 16px",
            display: "grid",
            gap: 11,
          }}
        >
          {PHASES.map(([name, left, width, color, g]) => (
            <div
              key={name}
              style={{
                display: "grid",
                gridTemplateColumns: "92px 1fr",
                gap: 12,
                alignItems: "center",
                fontWeight: 500,
              }}
            >
              <span>{name}</span>
              <div
                style={{
                  position: "relative",
                  height: 26,
                  background: "linear-gradient(90deg, #e6ddd0 1px, #0000 1px) 0 0/16.66% 100%",
                }}
              >
                <div
                  className={`gx ${g}`}
                  style={abs({ left, width, height: "100%", borderRadius: 9, background: color })}
                />
              </div>
            </div>
          ))}
        </div>
      </BoardCard>

      <PhoneCard
        step="05 Sign-off"
        title="A portal your clients will use"
        text="They see progress, files and invoices, and approve in one tap."
      >
        <div style={{ fontSize: 13, color: "#e2c9c2" }}>Nova Pharma website</div>
        <div
          className="num"
          style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.15 }}
        >
          72% done
        </div>
        <div style={{ marginTop: 12 }}>
          <Track w="72%" color="#ff4d31" bg="#ffffff26" />
        </div>
        <div className="fl" style={{ padding: "12px 13px", marginTop: 14 }}>
          <span style={{ color: "#5d5553" }}>Waiting for you</span>
          <br />
          <b>Homepage design</b>
        </div>
        <div
          className="btn pri pr"
          style={{
            position: "relative",
            overflow: "hidden",
            marginTop: 12,
            width: "100%",
            minHeight: 44,
            fontSize: 15,
          }}
        >
          Approve
          <span className="swb" style={{ background: "#14915a", color: "#fff" }}>
            Approved
          </span>
          <span className="tap" />
        </div>
      </PhoneCard>

      <CreamCard
        step="06 Billing"
        title="Retainers that bill themselves"
        text="The invoice goes out on the first, and reminders follow until it is paid."
      >
        <div className="row sb">
          <b style={{ fontSize: 16 }}>Nova Pharma retainer</b>
          <b className="num">₹75,000</b>
        </div>
        <div className="row" style={{ marginTop: 14, gap: 8 }}>
          {["Oct", "Nov", "Dec"].map((m, i) => (
            <span key={m} className={`row v${i + 1}`} style={okPill}>
              <span style={{ color: "#86e3ab", display: "grid" }}>
                <I n="ok" style={{ width: 15, height: 15 }} />
              </span>
              {m}
            </span>
          ))}
        </div>
      </CreamCard>

      <SplitCard
        step="07 Profit"
        title="Know which client makes you money"
        text="Time, cost and fee sit on the same job, so you see the clients who quietly lose you money."
        panel="Nova Pharma, hours so far"
      >
        <div className="row" style={{ gap: 24, marginTop: 16 }}>
          <div className="dnt" style={{ position: "relative", width: 172, flex: "none" }}>
            <svg
              viewBox="0 0 100 100"
              width="100%"
              fill="none"
              strokeWidth={9}
              strokeLinecap="round"
              style={{ transform: "rotate(-90deg)", display: "block" }}
            >
              {HOURS.map(([color, dash, offset]) => (
                <circle
                  key={color}
                  className="arc"
                  cx={50}
                  cy={50}
                  r={42}
                  stroke={color}
                  strokeDasharray={dash}
                  strokeDashoffset={offset}
                  style={{ "--d": dash } as React.CSSProperties}
                />
              ))}
            </svg>
            <b
              className="num"
              style={abs({
                inset: 0,
                display: "grid",
                placeItems: "center",
                fontSize: 26,
                letterSpacing: "-.03em",
              })}
            >
              412
            </b>
          </div>
          <div className="col num" style={{ gap: 12 }}>
            {HOURS.map(([color, , , hours, label], i) => (
              <div
                key={label}
                className={`row v${i + 1}`}
                style={{ alignItems: "flex-start", gap: 9 }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    flex: "none",
                    marginTop: 6,
                    borderRadius: 3,
                    background: color,
                  }}
                />
                <div>
                  <b>{hours}</b>
                  <div style={{ color: "#5d5553" }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SplitCard>
    </div>
  );
}

/* ---------- product business ---------- */

const CHANNELS: [icon: keyof typeof paths, label: string, v: string, pos: React.CSSProperties][] = [
  ["cash", "Shop counter", "v1", { left: "5%", top: 30 }],
  ["cart", "Website", "v2", { right: "5%", top: 42 }],
  ["trk", "Distributor", "v3", { left: "9%", top: 88 }],
  ["chat", "WhatsApp", "v4", { right: "8%", top: 100 }],
];

const BRANCHES: [name: string, units: string, w: string, color: string, g: string][] = [
  ["Ahmedabad", "780 units", "86%", "#0c0a0a", ""],
  ["Surat", "410 units", "52%", "#ff8f77", "g2"],
  ["Vadodara", "38 units", "9%", "#ff4d31", "g3"],
];

const QUOTES: [name: string, quote: string, v: string, best?: boolean][] = [
  ["Prime Steel", "₹1,24,000, 6 days", "v1"],
  ["Shree Metals", "₹1,18,500, 3 days", "v2", true],
  ["Orbit Steel", "₹1,21,200, 9 days", "v3"],
];

const FLOOR: [stage: string, color: string, work: [string, string, string, string][]][] = [
  [
    "Cutting",
    "#ff4d31",
    [
      ["Steel cabinet", "120 units", "64%", "v1"],
      ["Door frame", "80 units", "30%", "v4"],
    ],
  ],
  [
    "Assembly",
    "#3d5a8f",
    [
      ["Control panel", "40 units", "52%", "v2"],
      ["Mounting kit", "300 units", "18%", "v5"],
    ],
  ],
  [
    "Checked",
    "#14915a",
    [
      ["Bracket set", "500 units", "100%", "v3"],
      ["Rack shelf", "60 units", "100%", "v5"],
    ],
  ],
];

/** Barcode bar widths from the design file. */
const BARS = [
  4, 3, 6, 2, 2, 2, 4, 2, 3, 2, 2, 6, 6, 2, 3, 2, 6, 2, 2, 3, 2, 6, 2, 3, 2, 3, 4, 6, 3, 2, 4, 3, 2,
  3, 4, 2, 2, 2, 3, 6, 6, 4, 6, 6, 4, 4,
];

/** Order 2291 split into its costs and what is left; bar width is twice the share. */
const MARGINS: [name: string, pct: string, w: string, color: string, g: string][] = [
  ["Material", "46%", "92%", "#0c0a0a", ""],
  ["Labour", "14%", "28%", "#6b6361", "g2"],
  ["Freight", "4%", "8%", "#a39a97", "g2"],
  ["Discount", "2%", "4%", "#cfc7c4", "g3"],
  ["Margin", "34%", "68%", "#ff4d31", "g3"],
];

function ProductBento() {
  return (
    <div className="bento">
      <div className="c s4" style={tint("#f1e4d1")}>
        <div className="art" aria-hidden>
          {CHANNELS.map(([icon, label, v, pos]) => (
            <Chip key={label} v={v} style={{ ...pos, padding: "9px 15px 9px 9px" }}>
              <span className="tile" style={{ width: 28, height: 28, borderRadius: 9 }}>
                <I n={icon} style={{ width: 15, height: 15 }} />
              </span>
              {label}
            </Chip>
          ))}
          <div
            className="v5"
            style={abs({
              left: "50%",
              top: 166,
              width: 280,
              marginLeft: -140,
              padding: 7,
              borderRadius: 24,
              background: "#ffffff8c",
              boxShadow: "0 0 0 1px #fff, 0 26px 40px -24px #5c201280",
            })}
          >
            <div className="fl" style={{ padding: "14px 16px" }}>
              <div className="row sb">
                <b style={{ fontSize: 16 }}>Order 2291, Global Mart</b>
                <span
                  style={{
                    background: "#d8f3e2",
                    color: "#0b6b38",
                    borderRadius: 99,
                    padding: "3px 10px",
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  In stock
                </span>
              </div>
              <div className="row sb" style={{ marginTop: 9, color: "#5d5553" }}>
                <span>120 steel cabinets</span>
                <b className="num" style={{ color: "#0c0a0a", fontSize: 18 }}>
                  ₹11,40,000
                </b>
              </div>
            </div>
          </div>
        </div>
        <Tx step="01 Order" title="Every order in one queue">
          <p>Counter, website, distributor and WhatsApp orders land together and check stock.</p>
        </Tx>
      </div>

      <div className="c s4" style={tint("#ebe4d8")}>
        <div className="art" aria-hidden>
          <div
            className="fl"
            style={abs({
              left: "50%",
              top: 24,
              width: 300,
              marginLeft: -150,
              maxWidth: "92%",
              padding: "18px 20px",
              borderRadius: 22,
            })}
          >
            <b style={{ fontSize: 15 }}>Steel cabinets in stock</b>
            {BRANCHES.map(([name, units, w, color, g]) => (
              <div key={name} style={{ padding: "9px 0" }}>
                <div className="row sb">
                  <b>{name}</b>
                  <span className="num" style={{ color: "#5d5553" }}>
                    {units}
                  </span>
                </div>
                <Track w={w} color={color} g={g} />
              </div>
            ))}
          </div>
          <div
            className="row v5"
            style={abs({
              left: "50%",
              top: 234,
              width: 270,
              marginLeft: -135,
              justifyContent: "center",
              background: "#0c0a0a",
              color: "#fff",
              borderRadius: 99,
              padding: 12,
              fontSize: 14,
              fontWeight: 600,
            })}
          >
            <Spark size={16} style={{ color: "#ff7a5e" }} />
            Move 100 to Vadodara
          </div>
        </div>
        <Tx step="02 Stock" title="One stock count, every location">
          <p>See what is where, and move it before a branch runs out.</p>
        </Tx>
      </div>

      <div className="c s4" style={tint("#f3ede4")}>
        <div className="art" aria-hidden>
          <div
            className="fl"
            style={abs({
              left: "50%",
              top: 28,
              width: 308,
              marginLeft: -154,
              maxWidth: "92%",
              padding: "16px 18px",
              borderRadius: 22,
            })}
          >
            <b style={{ fontSize: 15 }}>Steel sheet, 2 tonnes</b>
            {QUOTES.map(([name, quote, v, best]) => (
              <div
                key={name}
                className={`row sb ${v}`}
                style={{
                  marginTop: 9,
                  padding: "10px 13px",
                  borderRadius: 13,
                  background: best ? "#ffd3c7" : "#f4efe7",
                }}
              >
                <span style={{ fontWeight: 600 }}>{name}</span>
                <span className="num">{quote}</span>
              </div>
            ))}
            <div
              className="v4"
              style={{
                marginTop: 12,
                background: "#0c0a0a",
                color: "#fff",
                borderRadius: 99,
                textAlign: "center",
                padding: 10,
                fontWeight: 600,
              }}
            >
              Order Shree Metals
            </div>
          </div>
        </div>
        <Tx step="03 Purchase" title="Suppliers compared for you">
          <p>Rates and delivery days side by side, and the order one tap away.</p>
        </Tx>
      </div>

      <BoardCard
        step="04 Production"
        icon="fac"
        board="Production floor"
        prompt="What will be late this week?"
        cta="Ask"
        title="Production you can see from your desk"
        text="Every work order, its material and its quality check, from raw stock to finished goods."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 10,
            marginTop: 16,
            background: "#f7f3ed",
            borderRadius: 18,
            padding: 10,
          }}
        >
          {FLOOR.map(([stage, color, work]) => (
            <div key={stage} className="col" style={{ gap: 8 }}>
              <div className="row" style={{ gap: 7, padding: "3px 4px", fontWeight: 500 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
                {stage}
              </div>
              {work.map(([name, qty, pct, v]) => (
                <div
                  key={name}
                  className={v}
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: 12,
                    boxShadow: "0 0 0 1px #ebe4d9",
                  }}
                >
                  <b>{name}</b>
                  <div style={{ color: "#5d5553", fontSize: 13 }}>{qty}</div>
                  <Track w={pct} color={color} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </BoardCard>

      <PhoneCard
        step="05 Dispatch"
        title="Dispatch without the calls"
        text="Live route, delivery proof, and the customer told for you."
      >
        <div style={{ fontSize: 13, color: "#e2c9c2" }}>Vehicle 07 to Global Mart</div>
        <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.15 }}>
          Arriving 11:45
        </div>
        <svg
          viewBox="0 0 226 130"
          style={{
            display: "block",
            width: "100%",
            borderRadius: 16,
            marginTop: 12,
            background: "#2b1a14",
          }}
          fill="none"
        >
          <path
            d="M0 42h226M0 94h226M50 0v130M118 0v130M186 0v130"
            stroke="#3d271f"
            strokeWidth={7}
          />
          <path d="M32 94H118V42H200" stroke="#ffffff33" strokeWidth={4} strokeLinejoin="round" />
          <path
            className="arc"
            pathLength={264}
            strokeDasharray="264 264"
            style={{ "--d": "264 264", animationTimingFunction: "linear" } as React.CSSProperties}
            d="M32 94H118V42H182"
            stroke="#ff4d31"
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <circle cx={32} cy={94} r={5} fill="#fff" />
          <circle cx={200} cy={42} r={5} fill="#fff" />
          <g className="rd">
            <circle cx={32} cy={94} r={11} fill="#ff4d31" />
            <circle cx={32} cy={94} r={4} fill="#fff" />
          </g>
        </svg>
      </PhoneCard>

      <CreamCard
        step="06 Delivery"
        title="Scan it in, scan it out"
        text="Batch, serial and expiry captured by phone or scanner. No typing."
      >
        <div className="bcd" style={{ position: "relative", height: 92, overflow: "hidden" }}>
          <div className="row" style={{ gap: 5 }}>
            {BARS.map((w, i) => (
              <i
                key={i}
                style={{ width: w, height: 92, flex: "none", background: "#fff", display: "block" }}
              />
            ))}
          </div>
          <div
            className="scn"
            style={abs({
              left: 0,
              right: 0,
              top: -2,
              height: 3,
              background: "#ff4d31",
            })}
          />
        </div>
        <div className="row sb" style={{ marginTop: 12, fontSize: 15 }}>
          <b>Global Mart, batch A41</b>
          <span className="v3" style={{ color: "#86e3ab", fontWeight: 600 }}>
            120 received
          </span>
        </div>
      </CreamCard>

      <SplitCard
        step="07 Margin"
        title="Know what each product really earns"
        text="Material, labour, freight and discount are counted, so the price list stops guessing."
        panel="Order 2291, where the money goes"
      >
        {MARGINS.map(([name, pct, w, color, g]) => (
          <div key={name} style={{ padding: "9px 0" }}>
            <div className="row sb">
              <span style={{ fontWeight: 500 }}>{name}</span>
              <b className="num">{pct}</b>
            </div>
            <Track w={w} color={color} g={g} />
          </div>
        ))}
      </SplitCard>
    </div>
  );
}
