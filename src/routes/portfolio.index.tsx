import { useState } from "react";
import type * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/site/PageShell";
import { PageHero, heroLede } from "@/components/site/PageHero";
import { Process } from "@/components/site/Process";
import { lightBand } from "@/components/home/ui";
import { projects, type Project } from "@/components/portfolio/projects";
import { ProjectStage, appTagline } from "@/components/portfolio/MiniApps";

const description =
  "Websites, CRMs and automation we've built for real estate, construction, finance, media and manufacturing clients.";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio | Vertex Tech House" },
      { name: "description", content: description },
      { property: "og:title", content: "Portfolio | Vertex Tech House" },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://vertextechhouse.com/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://vertextechhouse.com/portfolio" }],
  }),
  component: PortfolioPage,
});

// Systems first (they run behind a login, so they get a running sample screen), then websites.
const ordered = [
  ...projects.filter((p) => p.kind === "app"),
  ...projects.filter((p) => p.kind === "website"),
];

const filters = [
  ["All work", () => true],
  ["CRMs and systems", (p: Project) => p.kind === "app"],
  ["Websites", (p: Project) => p.kind === "website"],
] as const;

/** Every third card runs full width with its story beside it; a half card left alone at the end does too. */
const isWide = (i: number, n: number) => i % 3 === 0 || (i === n - 1 && i % 3 === 1);

const muted = "text-[#5d5553] dark:text-neutral-400";
const card =
  "group relative block rounded-[1.75rem] bg-white p-2 shadow-[0_24px_48px_-30px_rgba(58,18,10,0.45)] ring-1 ring-black/5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_36px_64px_-30px_rgba(58,18,10,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d31] motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:bg-neutral-900 dark:ring-white/10";

function PortfolioPage() {
  const [filter, setFilter] = useState(0);
  const reduce = useReducedMotion();
  const shown = ordered.filter(filters[filter][1]);

  return (
    <PageShell>
      {/* TODO(content): the mockup also promises "what the client says". Add client quotes to
          each case study once clients approve them. */}
      <PageHero title="Work you can check">
        <p className={heroLede}>
          Watch each system run, then open it for the problem, the solution and what we built.
        </p>
      </PageHero>

      <section className={cn(lightBand, "bg-[#f3eeec] dark:bg-neutral-950")}>
        <div className="mx-auto max-w-7xl">
          <div
            role="group"
            aria-label="Filter projects"
            className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-[0_10px_30px_-18px_rgba(58,18,10,0.4)] ring-1 ring-black/5 [scrollbar-width:none] dark:bg-neutral-900 dark:ring-white/10"
          >
            {filters.map(([label, test], i) => (
              <button
                key={label}
                type="button"
                aria-pressed={filter === i}
                onClick={() => setFilter(i)}
                className={cn(
                  "relative shrink-0 rounded-full px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-sm",
                  filter === i
                    ? "text-white dark:text-neutral-950"
                    : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white",
                )}
              >
                {filter === i && (
                  <motion.span
                    layoutId="portfolio-filter"
                    className="absolute inset-0 rounded-full bg-neutral-950 dark:bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {label}{" "}
                  <span className="tabular-nums opacity-60">{ordered.filter(test).length}</span>
                </span>
              </button>
            ))}
          </div>

          <motion.ul
            layout={!reduce}
            className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-6"
          >
            {shown.map((p, i) => {
              const wide = isWide(i, shown.length);
              return (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  className={wide ? "md:col-span-2" : undefined}
                  initial={reduce ? false : { opacity: 0, y: 48, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: wide ? 0 : ((i + 1) % 3) * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {wide ? <WideCard project={p} /> : <ProjectCard project={p} />}
                </motion.li>
              );
            })}
          </motion.ul>
          <p className={cn("mt-10 text-center text-sm", muted)}>
            CRM screens show sample data, because client records are private.
          </p>
        </div>
      </section>

      <Process />
    </PageShell>
  );
}

const status = (p: Project) => p.status ?? (p.url ? "Live" : `Built in ${p.year}`);

/** A "View" disc that trails the pointer over a card's screen. Mouse only; hidden for reduced motion. */
function useCursor() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const track = (e: React.PointerEvent<HTMLElement>, jump = false) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    if (jump) {
      sx.jump(x.get());
      sy.jump(y.get());
    }
  };
  const handlers = {
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => track(e, true),
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => track(e),
  };
  const disc = reduce ? null : (
    <motion.span
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none absolute top-0 left-0 z-10 -mt-11 -ml-11 grid h-22 w-22 scale-0 place-items-center rounded-full bg-white text-sm font-semibold text-neutral-950 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] transition-[scale] duration-300 group-hover:scale-100 [@media(hover:none)]:hidden"
    >
      View
    </motion.span>
  );
  return { handlers, disc };
}

function Arrow() {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors duration-300 group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950 dark:group-hover:bg-[#ff4d31] dark:group-hover:text-white">
      <ArrowRight
        className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none"
        aria-hidden
      />
    </span>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const { handlers, disc } = useCursor();
  return (
    <Link to="/portfolio/$slug" params={{ slug: p.slug }} className={card}>
      <div className="relative" {...handlers}>
        <ProjectStage project={p} className="aspect-[16/11]" />
        {disc}
      </div>
      <div className="flex items-end justify-between gap-4 px-4 pt-5 pb-3 sm:px-5">
        <div className="min-w-0">
          <p className={cn("truncate text-[13px] font-medium", muted)}>
            {appTagline[p.slug] ?? p.industry} · {p.year}
          </p>
          <h2 className="mt-1 truncate text-2xl font-medium tracking-[-0.03em] text-neutral-950 dark:text-white">
            {p.name}
          </h2>
          <p className={cn("mt-0.5 truncate", muted)}>{p.headline ?? p.summary}</p>
        </div>
        <Arrow />
      </div>
    </Link>
  );
}

/** Full-width card: the screen on the left, the outcome and the facts on the right. */
function WideCard({ project: p }: { project: Project }) {
  const { handlers, disc } = useCursor();
  const facts: [string, React.ReactNode][] = [
    ["Client", p.client],
    [
      "Status",
      <span key="s" className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31]" aria-hidden />
        {status(p)}
      </span>,
    ],
    [
      p.integrations ? "Connects to" : "Built with",
      (p.integrations ?? p.stack).slice(0, 3).join(", "),
    ],
  ];
  return (
    <Link
      to="/portfolio/$slug"
      params={{ slug: p.slug }}
      className={cn(card, "rounded-[2rem] md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}
    >
      <div className="relative" {...handlers}>
        <ProjectStage
          project={p}
          className="aspect-[16/11] md:aspect-auto md:h-full md:min-h-[440px] md:rounded-[1.6rem]"
        />
        {disc}
      </div>
      <div className="flex flex-col px-4 pt-6 pb-4 sm:px-5 md:px-9 md:pt-9 md:pb-7 lg:px-11">
        <p className={cn("text-[13px] font-medium", muted)}>
          {appTagline[p.slug] ?? p.industry} · {p.year}
        </p>
        <h2 className="mt-2 text-lg font-medium tracking-[-0.02em] text-neutral-950 dark:text-white">
          {p.name}
        </h2>
        <p className="mt-3 text-3xl leading-[1.05] font-medium tracking-[-0.045em] text-balance text-neutral-950 md:text-[2.6rem] dark:text-white">
          {p.headline ?? p.summary}
        </p>
        {p.about && <p className={cn("mt-4 leading-relaxed", muted)}>{p.about}</p>}
        <div className="mt-8 md:mt-auto md:pt-8">
          <dl className="border-t border-black/[0.08] text-sm dark:border-white/10">
            {facts.map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between gap-6 border-b border-black/[0.08] py-3 dark:border-white/10"
              >
                <dt className={muted}>{k}</dt>
                <dd className="text-right font-medium text-neutral-950 dark:text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-[15px] font-semibold text-neutral-950 dark:text-white">
            Read the case study
          </span>
          <Arrow />
        </div>
      </div>
    </Link>
  );
}
