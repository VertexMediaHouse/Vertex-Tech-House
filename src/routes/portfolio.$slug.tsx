import type * as React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { calTrigger } from "@/lib/contact";
import { PageShell } from "@/components/site/PageShell";
import { PageHero, heroLede } from "@/components/site/PageHero";
import { h2, lede, lightBand, orangeBtn } from "@/components/home/ui";
import { MiniApp, ProjectStage, appTagline, stage } from "@/components/portfolio/MiniApps";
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
      className={cn(
        "overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/10 dark:ring-white/15",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          ))}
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
      <div className="overflow-hidden rounded-[1.75rem] bg-neutral-100 p-2 ring-1 ring-black/5 dark:bg-white/[0.04] dark:ring-white/10">
        <img
          src={src}
          alt={`${p.name}: ${caption}`}
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full rounded-[1.35rem] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <p className="mt-3 px-2 text-sm text-neutral-500 dark:text-neutral-400">{caption}</p>
    </a>
  );
}

const card =
  "rounded-[1.75rem] bg-white p-6 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10";
const muted = "text-neutral-600 dark:text-neutral-400";
const numTile =
  "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-sm font-semibold text-white tabular-nums shadow-[0_6px_18px_-6px_rgba(255,77,49,0.9)]";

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
      <PageHero
        eyebrow={
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All work
          </Link>
        }
        title={p.name}
        visual={
          p.gallery ? (
            <BrowserFrame host={host}>
              <img
                src={projectImage(p.slug, "1")}
                alt={`${p.name}: ${p.gallery[0]}`}
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </BrowserFrame>
          ) : p.kind === "app" ? (
            <div aria-hidden className={cn(stage, "aspect-[16/10] md:aspect-[16/8]")}>
              <MiniApp slug={p.slug} />
            </div>
          ) : undefined
        }
      >
        <p className={heroLede}>{p.summary}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {p.url ? (
            <a href={p.url} target="_blank" rel="noopener noreferrer" className={orangeBtn}>
              Visit live site
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <>
              <button type="button" className={orangeBtn} {...calTrigger}>
                Book a walkthrough
              </button>
              <p className="inline-flex items-center gap-2 px-2 text-sm text-neutral-400">
                <Lock className="h-4 w-4" aria-hidden />
                Runs behind a login
              </p>
            </>
          )}
        </div>
      </PageHero>

      {/* facts, then the story */}
      <section className={lightBand}>
        <div className="mx-auto max-w-7xl">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-neutral-100 p-5 dark:bg-white/[0.06]">
                <dt className="text-sm text-neutral-500 dark:text-neutral-400">{k}</dt>
                <dd className="mt-1 font-medium text-balance">{v}</dd>
              </div>
            ))}
          </dl>
          {p.kind === "app" && (
            <p className="mt-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
              The screen above shows sample data, because client records are private.
            </p>
          )}

          {p.gallery ? (
            <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
              {story.map(([label, text], i) => (
                <div key={label} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div className={cn("md:col-span-7", i % 2 && "md:order-2")}>
                    <Shot project={p} n={i + 2} />
                  </div>
                  <div className={cn("md:col-span-5", i % 2 && "md:order-1")}>
                    <span className={numTile}>{i + 1}</span>
                    <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] md:text-[2.75rem] md:leading-[1.05]">
                      {label}
                    </h2>
                    <p className={cn("mt-5 text-[17px] leading-relaxed", muted)}>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ol className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3">
              {story.map(([label, text], i) => (
                <li key={label} className={cn(card, "bg-neutral-100 ring-0 dark:bg-white/[0.06]")}>
                  <span className={numTile}>{i + 1}</span>
                  <h2 className="mt-5 text-2xl font-medium tracking-[-0.03em]">{label}</h2>
                  <p className={cn("mt-3 leading-relaxed", muted)}>{text}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* what's inside, the full page, and what we did */}
      <section className={cn(lightBand, "bg-neutral-100 dark:bg-neutral-950")}>
        <div className="mx-auto max-w-7xl">
          <h2 className={h2}>What's inside</h2>
          <p className={lede}>The parts of {p.name} that do the work.</p>

          {p.gallery && (
            <figure className="mt-12">
              <BrowserFrame host={host}>
                <img
                  src={projectImage(p.slug, "5")}
                  alt={`${p.name}: ${p.gallery[4]}`}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/8] w-full object-cover object-top"
                />
              </BrowserFrame>
              <figcaption className="mt-3 text-sm text-neutral-500">{p.gallery[4]}</figcaption>
            </figure>
          )}

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <li key={f.title} className={card}>
                <span className={numTile}>{i + 1}</span>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.02em]">{f.title}</h3>
                <p className={cn("mt-2 leading-relaxed", muted)}>{f.body}</p>
              </li>
            ))}
          </ol>

          {p.gallery && (
            <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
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
              </div>
              <div className="lg:col-span-4">
                <div className="mx-auto w-full max-w-[18rem] rounded-[2.5rem] bg-neutral-950 p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10 dark:ring-white/15">
                  <img
                    src={projectImage(p.slug, "mobile")}
                    alt={`${p.name} on mobile`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[390/844] w-full rounded-[2rem] object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-neutral-500">On mobile</p>
              </div>
            </div>
          )}

          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["What we did", p.services],
                ["Built with", p.stack],
              ] as const
            ).map(([label, items]) => (
              <div key={label} className={card}>
                <h2 className="text-sm text-neutral-500 dark:text-neutral-400">{label}</h2>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {items.map((x) => (
                    <li
                      key={x}
                      className="rounded-full bg-neutral-100 px-3 py-1.5 text-sm font-medium dark:bg-white/10"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* next project */}
      <section className={lightBand}>
        <div className="mx-auto max-w-7xl">
          <Link
            to="/portfolio/$slug"
            params={{ slug: next.slug }}
            className="group grid items-center gap-6 rounded-[2rem] bg-neutral-100 p-2 transition-colors hover:bg-neutral-200/70 md:grid-cols-2 dark:bg-white/[0.06] dark:hover:bg-white/10"
          >
            <ProjectStage project={next} className="aspect-[16/10]" />
            <div className="flex items-end justify-between gap-6 p-4 md:p-8">
              <div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">Next project</span>
                <p className="mt-2 text-4xl font-medium tracking-[-0.04em] md:text-5xl">
                  {next.name}
                </p>
                <p className={cn("mt-2", muted)}>{appTagline[next.slug] ?? next.industry}</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950">
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
