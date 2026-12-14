import * as React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import {
  projects,
  projectBySlug,
  projectImage,
  type Project,
} from "@/components/portfolio/projects";

const SITE = "https://vertextechhouse.com";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    if (!(params.slug in projectBySlug)) throw notFound();
  },
  head: ({ params }) => {
    const p = projectBySlug[params.slug];
    if (!p) return {};
    const url = `${SITE}/portfolio/${p.slug}`;
    const title = `${p.name}: ${p.industry} | Vertex Tech House`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: p.name,
          description: p.summary,
          url,
          ...(p.kind === "website" && { image: `${SITE}${projectImage(p.slug, "1")}` }),
          creator: { "@type": "Organization", name: "Vertex Tech House", url: SITE },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE}/portfolio` },
            { "@type": "ListItem", position: 3, name: p.name, item: url },
          ],
        },
      ],
    };
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:url", content: url },
        ...(p.kind === "website"
          ? [{ property: "og:image", content: `${SITE}${projectImage(p.slug, "1")}` }]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: function ProjectRoute() {
    return <ProjectPage project={projectBySlug[Route.useParams().slug]} />;
  },
});

const ease = [0.16, 1, 0.3, 1] as const;

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Light browser chrome around a screenshot. */
function BrowserFrame({
  host,
  className,
  children,
}: {
  host: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white ring-1 ring-black/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] dark:ring-white/15 ${className ?? ""}`}
    >
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-xs text-neutral-500">
          {host}
        </span>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}

/** One gallery screenshot with its caption; opens full size in a new tab. */
function Shot({ project: p, n }: { project: Project; n: number }) {
  const src = projectImage(p.slug, String(n));
  const caption = p.gallery?.[n - 1] ?? "";
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)] dark:bg-white/[0.04] dark:ring-white/10">
        <img
          src={src}
          alt={`${p.name}: ${caption}`}
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <p className="mt-3 text-sm text-neutral-500">{caption}</p>
    </a>
  );
}

const sectionLabel =
  "text-sm font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400";
const bodyText = "text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-300";

function ProjectPage({ project: p }: { project: Project }) {
  const host = p.url ? new URL(p.url).host : "";
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];

  const meta: [string, string][] = [
    ["Client", p.client],
    ["Industry", p.industry],
    ["Location", p.location],
    ["Year", p.year],
  ];
  const story: [string, string][] = [
    ["Overview", p.overview],
    ["The challenge", p.challenge],
    ["What we built", p.solution],
  ];

  return (
    <PageShell>
      <article className="relative w-full px-4 pt-28 pb-12 sm:px-6 md:px-8 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-7xl">
          {/* header */}
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All work
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/60 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31]" />
                {p.kind === "website" ? "Website" : "Private system"}
              </span>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl lg:text-7xl dark:text-white">
                {p.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-neutral-600 md:text-xl dark:text-neutral-400">
                {p.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950 dark:hover:bg-[#ff4d31] dark:hover:text-white"
                >
                  Visit live site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-5 py-3 text-sm font-medium text-neutral-600 dark:border-white/15 dark:text-neutral-300">
                  <Lock className="h-4 w-4" />
                  Login only, walkthrough on request
                </span>
              )}
            </div>
          </div>

          {/* hero shot, straight under the title */}
          {p.gallery && (
            <Reveal className="mt-12">
              <BrowserFrame host={host}>
                <img
                  src={projectImage(p.slug, "1")}
                  alt={`${p.name}: ${p.gallery[0]}`}
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </BrowserFrame>
            </Reveal>
          )}

          {/* facts */}
          <dl className="mt-10 grid grid-cols-2 border-t border-neutral-200 md:grid-cols-4 dark:border-white/10">
            {meta.map(([k, v]) => (
              <div
                key={k}
                className="border-b border-neutral-200 py-5 pr-4 md:border-b-0 dark:border-white/10"
              >
                <dt className="text-xs text-neutral-500">{k}</dt>
                <dd className="mt-1 text-[15px] font-medium text-neutral-950 dark:text-white">
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          {/* story: each part sits next to a screen, alternating sides */}
          {p.gallery ? (
            <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
              {story.map(([label, text], i) => (
                <Reveal key={label} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                    <Shot project={p} n={i + 2} />
                  </div>
                  <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                    <span className="text-sm font-medium tabular-nums text-[#ff4d31]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">
                      {label}
                    </h2>
                    <p className={`mt-5 ${bodyText}`}>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-20 divide-y divide-neutral-200 border-y border-neutral-200 md:mt-28 dark:divide-white/10 dark:border-white/10">
              {story.map(([label, text]) => (
                <Reveal key={label} className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                  <h2 className={`md:col-span-4 ${sectionLabel}`}>{label}</h2>
                  <p className={`max-w-[62ch] md:col-span-8 ${bodyText}`}>{text}</p>
                </Reveal>
              ))}
            </div>
          )}

          {/* features: one wide screen, then a plain numbered list */}
          <section className="mt-20 md:mt-28">
            <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
              <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:col-span-6 md:text-5xl dark:text-white">
                What's inside
              </h2>
              <p className="text-[15px] leading-relaxed text-neutral-600 md:col-span-5 md:col-start-8 dark:text-neutral-400">
                The parts of {p.name} that do the work, from first visit to a lead in the inbox.
              </p>
            </div>

            {p.gallery && (
              <Reveal className="mt-10">
                <BrowserFrame host={host}>
                  <img
                    src={projectImage(p.slug, "5")}
                    alt={`${p.name}: ${p.gallery[4]}`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/8] w-full object-cover object-top"
                  />
                </BrowserFrame>
                <p className="mt-3 text-sm text-neutral-500">{p.gallery[4]}</p>
              </Reveal>
            )}

            <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {p.features.map((f, i) => (
                <li key={f.title} className="border-t border-neutral-200 pt-5 dark:border-white/10">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-medium tabular-nums text-[#ff4d31]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {f.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* full page and mobile */}
          {p.gallery && (
            <section className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-8">
                <BrowserFrame host={host}>
                  <div
                    className="h-[28rem] overflow-y-auto overscroll-contain md:h-[36rem]"
                    tabIndex={0}
                    aria-label={`Full ${p.name} home page, scrollable`}
                  >
                    <img
                      src={projectImage(p.slug, "full")}
                      alt={`${p.name} home page, full length`}
                      loading="lazy"
                      decoding="async"
                      className="block w-full"
                    />
                  </div>
                </BrowserFrame>
                <p className="mt-3 text-sm text-neutral-500">
                  Full home page. Scroll inside the window.
                </p>
              </Reveal>
              <Reveal className="lg:col-span-4">
                <div className="mx-auto w-full max-w-[18rem] rounded-[2.5rem] bg-neutral-950 p-2.5 ring-1 ring-black/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] dark:ring-white/15">
                  <img
                    src={projectImage(p.slug, "mobile")}
                    alt={`${p.name} on mobile`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[390/844] w-full rounded-[2rem] object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-neutral-500">On mobile</p>
              </Reveal>
            </section>
          )}

          {/* services & stack */}
          <div className="mt-20 grid gap-10 border-t border-neutral-200 pt-10 md:mt-28 md:grid-cols-12 dark:border-white/10">
            <h2 className={`md:col-span-4 ${sectionLabel}`}>What we did</h2>
            <div className="grid gap-8 sm:grid-cols-2 md:col-span-8">
              {(
                [
                  ["Services", p.services],
                  ["Built with", p.stack],
                ] as const
              ).map(([label, items]) => (
                <div key={label}>
                  <h3 className="text-xs text-neutral-500">{label}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-700 dark:border-white/15 dark:text-neutral-300"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* next project */}
          <Link
            to="/portfolio/$slug"
            params={{ slug: next.slug }}
            className="group mt-20 flex items-end justify-between gap-6 border-t border-neutral-200 pt-10 md:mt-28 dark:border-white/10"
          >
            <div>
              <span className="text-sm text-neutral-500">Next project</span>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-[#ff4d31] md:text-5xl dark:text-white">
                {next.name}
              </div>
              <div className="mt-1 text-sm text-neutral-500">{next.industry}</div>
            </div>
            <ArrowRight className="mb-2 h-8 w-8 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-[#ff4d31]" />
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
