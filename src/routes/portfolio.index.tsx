import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { projects, projectImage, type Project } from "@/components/portfolio/projects";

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

const sites = projects.filter((p) => p.kind === "website");
const apps = projects.filter((p) => p.kind === "app");

const ease = [0.16, 1, 0.3, 1] as const;

function SiteCard({ site, index }: { site: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease }}
    >
      <Link
        to="/portfolio/$slug"
        params={{ slug: site.slug }}
        className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d31]"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-100 ring-1 ring-black/5 dark:bg-white/[0.04] dark:ring-white/10">
          {/* the page peeks up from the bottom; on hover it scrolls through the full screenshot */}
          <img
            src={projectImage(site.slug, "full")}
            alt={`${site.name} website`}
            loading="lazy"
            decoding="async"
            className="absolute inset-x-6 top-6 h-[calc(100%-1.5rem)] w-[calc(100%-3rem)] rounded-t-xl object-cover object-top shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)] ring-1 ring-black/10 transition-[object-position] duration-[5000ms] ease-in-out group-hover:object-bottom motion-reduce:transition-none sm:inset-x-10 sm:top-10 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-5rem)]"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              {site.name}
            </h3>
            <p className="mt-0.5 text-sm text-neutral-500">
              {site.industry} · {site.location}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white dark:border-white/15 dark:text-neutral-300 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-neutral-950">
            View project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
        <p className="mt-3 max-w-[60ch] px-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {site.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5 px-1">
          {site.tags.map((t) => (
            <li
              key={t}
              className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600 dark:bg-white/[0.06] dark:text-neutral-400"
            >
              {t}
            </li>
          ))}
        </ul>
      </Link>
    </motion.div>
  );
}

function PortfolioPage() {
  return (
    <PageShell>
      <section className="relative w-full px-4 pt-32 pb-12 sm:px-6 md:px-8 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/60 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31]" />
              Portfolio
            </span>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl lg:text-7xl dark:text-white">
              Work that's <span className="text-[#ff4d31]">live right now.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base text-neutral-600 md:text-lg dark:text-neutral-400">
              Websites, CRMs and automation running for clients in real estate, construction,
              finance, media and manufacturing. Hover a card to scroll the site, open it for the
              full story.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
            {sites.map((s, i) => (
              <SiteCard key={s.slug} site={s} index={i} />
            ))}
          </div>

          <div className="mt-28 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">
                CRMs & internal systems
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                These run behind a login with client data inside, so there's no public link. Open
                one for the full write-up, or ask us for a walkthrough on a call.
              </p>
            </div>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-8 dark:divide-white/10 dark:border-white/10">
              {apps.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: a.slug }}
                    className="group grid gap-1 py-6 sm:grid-cols-[12rem_1fr_auto] sm:items-center sm:gap-8"
                  >
                    <div>
                      <div className="text-lg font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-[#ff4d31] dark:text-white">
                        {a.name}
                      </div>
                      <div className="text-sm text-neutral-500">{a.tags[0]}</div>
                    </div>
                    <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {a.summary}
                    </p>
                    <ArrowRight className="hidden h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#ff4d31] sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
