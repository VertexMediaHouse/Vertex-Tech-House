import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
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

      <section className={cn(lightBand, "bg-neutral-100 dark:bg-neutral-950")}>
        <div className="mx-auto max-w-7xl">
          <div
            role="group"
            aria-label="Filter projects"
            className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5 [scrollbar-width:none] dark:bg-neutral-900 dark:ring-white/10"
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

          <motion.ul layout={!reduce} className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {shown.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </motion.ul>
          <p className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
            CRM screens show sample data, because client records are private.
          </p>
        </div>
      </section>

      <Process />
    </PageShell>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const tagline = appTagline[p.slug] ?? p.industry;
  return (
    <Link
      to="/portfolio/$slug"
      params={{ slug: p.slug }}
      className="group block rounded-[1.75rem] bg-white p-2 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d31] dark:bg-neutral-900 dark:ring-white/10"
    >
      <ProjectStage project={p} className="aspect-[16/11]" />
      <div className="flex items-center justify-between gap-4 px-4 pt-5 pb-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="truncate text-2xl font-medium tracking-[-0.03em] text-neutral-950 dark:text-white">
            {p.name}
          </h2>
          <p className="mt-0.5 truncate text-neutral-500 dark:text-neutral-400">{tagline}</p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950 dark:group-hover:bg-[#ff4d31] dark:group-hover:text-white">
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
