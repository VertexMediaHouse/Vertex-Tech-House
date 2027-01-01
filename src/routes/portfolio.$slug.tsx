import * as React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  Bot,
  Building2,
  CalendarDays,
  Check,
  Database,
  FileSpreadsheet,
  FileText,
  Globe,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Plug,
  Share2,
  Star,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/site/PageShell";
import { lightBand } from "@/components/home/ui";
import { MiniApp, appTagline, stage, walkthroughs } from "@/components/portfolio/MiniApps";
import {
  projects,
  projectBySlug,
  projectImage,
  type Project,
} from "@/components/portfolio/projects";
import { DrawTile } from "@/components/site/DrawTile";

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
          ...((p.kind === "website" || p.shots) && {
            image: `${SITE}${projectImage(p.slug, "1")}`,
          }),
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
        ...(p.kind === "website" || p.shots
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

/* ------------------------------------------------------------------ showcase */

/** One gallery screenshot in a browser window, standing on the orange stage. */
function SiteShot({ project: p, n, caption }: { project: Project; n: number; caption: string }) {
  return (
    <div className="absolute inset-x-[6%] top-[8%] bottom-0 flex flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.18),0_30px_60px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
        ))}
        <span className="mx-auto truncate pr-8 text-xs text-neutral-500">
          {p.url ? new URL(p.url).host : p.shots}
        </span>
      </div>
      <img
        src={projectImage(p.slug, String(n))}
        alt={`${p.name}: ${caption}`}
        decoding="async"
        className="min-h-0 w-full flex-1 object-cover object-top"
      />
    </div>
  );
}

/**
 * Tabs for the showcase: a project's walkthrough (after its real sign-in page, if it has one),
 * its gallery, or just its one running screen.
 */
function screensFor(p: Project): [label: string, screen: React.ReactNode][] {
  const walk = walkthroughs[p.slug];
  if (walk) {
    const screens = walk.map(([label, Screen]): [string, React.ReactNode] => [label, <Screen />]);
    if (p.shots)
      screens.unshift(["The real sign-in", <SiteShot project={p} n={1} caption="sign-in page" />]);
    return screens;
  }
  if (p.gallery)
    return p.gallery.map((caption, i) => [
      caption,
      <SiteShot project={p} n={i + 1} caption={caption} />,
    ]);
  return [[p.name, <MiniApp slug={p.slug} />]];
}

const pauseD = "M7 5h4v14H7zM13 5h4v14h-4z";
const playD = "M8 5l12 7-12 7z";

/** The orange stage with the screens, moving to the next tab every 7.6s until paused. */
function Showcase({ project: p }: { project: Project }) {
  const screens = screensFor(p);
  const [s, setS] = React.useState(0);
  const [play, setPlay] = React.useState(true);
  const reduce = useReducedMotion();
  const auto = play && !reduce && screens.length > 1;

  React.useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setS((x) => (x + 1) % screens.length), 7600);
    return () => clearTimeout(id);
  }, [auto, s, screens.length]);

  const app = p.kind === "app";
  return (
    <div>
      <div
        role={app ? "img" : undefined}
        aria-label={app ? `Animated walkthrough of ${p.name} with sample data` : undefined}
        className={cn(
          stage,
          "h-[380px] rounded-[1.65rem] sm:h-[440px] md:h-[540px] md:rounded-[2rem]",
        )}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={s}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            // the mini apps are drawn for small cards; scale them up for this bigger stage
            className={cn("absolute inset-0", app && "md:[zoom:1.25]")}
          >
            {screens[s][1]}
          </motion.div>
        </AnimatePresence>
      </div>

      {screens.length > 1 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-[31px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(58,18,10,0.07),0_20px_40px_-30px_rgba(58,18,10,0.9)] dark:bg-neutral-950 dark:shadow-none dark:ring-1 dark:ring-white/10">
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlay(!play)}
              aria-label={play ? "Pause walkthrough" : "Play walkthrough"}
              className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden>
                <path d={play ? pauseD : playD} />
              </svg>
            </button>
          )}
          {screens.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === s}
              onClick={() => setS(i)}
              className={cn(
                "min-h-[50px] flex-1 basis-auto rounded-full px-3.5 text-[15px] font-medium whitespace-nowrap transition-colors sm:text-base",
                i === s
                  ? "bg-[linear-gradient(#ff7a5e,#ff4d31_55%)] font-semibold text-neutral-950 shadow-[inset_0_1px_0_#ffc6b8]"
                  : "text-[#5d5553] hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- page */

const panel =
  "rounded-[2rem] bg-white shadow-[0_0_0_1px_rgba(58,18,10,0.06),0_30px_60px_-46px_rgba(58,18,10,1)] dark:bg-neutral-950 dark:shadow-none dark:ring-1 dark:ring-white/10";
const muted = "text-[#5d5553] dark:text-neutral-400";

/** icon for each `integrations` label in projects.ts; anything else gets a plug */
const integrationIcon: Record<string, LucideIcon> = {
  "Meta Ads": Megaphone,
  "Lead forms on Meta": Mail,
  Supabase: Database,
  "Resend email": Mail,
  "OpenAI chatbot": Bot,
  "Retail price listings": Tag,
  "Google reviews": Star,
  "Cloudflare Web Analytics": Activity,
  "Buyers list into the deal pipeline": Users,
  "Partner application form": FileText,
  "GoHighLevel-ready forms": FileText,
  "Interactive maps": MapPin,
  "Renter Passport verification": BadgeCheck,
  "Chat widget": MessageCircle,
  "Consultation booking": CalendarDays,
  "Google Maps location": MapPin,
  "Facebook, LinkedIn and Instagram": Share2,
  "Cal.com booking": CalendarDays,
  WhatsApp: MessageCircle,
  "Google Analytics": Activity,
  "Google Ads tracking": Megaphone,
  "Instagram and LinkedIn": Share2,
  "Excel import and export": FileSpreadsheet,
  "99acres": Building2,
  "Social media": Megaphone,
  Website: Globe,
  Referrals: Users,
  "Google Maps for every branch": MapPin,
  "Click-to-call": Phone,
  "LinkedIn and Instagram": Share2,
};

function Story({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-black/[0.07] py-8 md:grid-cols-[210px_minmax(0,1fr)] md:gap-7 md:py-11 [&+&]:border-t dark:border-white/10">
      <h2 className="text-[1.75rem] leading-[1.1] font-medium tracking-[-0.035em] md:text-[31px]">
        {title}
      </h2>
      <div className="text-lg leading-[1.55] text-neutral-700 md:text-xl dark:text-neutral-300">
        {children}
      </div>
    </section>
  );
}

function Side({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-black/[0.07] py-6.5 first:border-t-0 dark:border-white/10">
      <h2 className="mb-3 text-[22px] font-medium tracking-[-0.025em]">{title}</h2>
      {children}
    </section>
  );
}

function ProjectPage({ project: p }: { project: Project }) {
  const index = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const title = p.headline ?? p.name;
  const facts = [p.client !== title && p.client, appTagline[p.slug] ?? p.industry].filter(
    (x): x is string => !!x,
  );
  const status = p.status ?? (p.url ? "Live" : `Built in ${p.year}`);
  const site = p.website ?? p.url;
  const points = p.points ?? p.features.slice(0, 3).map((f) => f.title);

  return (
    <PageShell>
      <section className="dark relative -mt-24 overflow-hidden bg-black bg-[radial-gradient(58%_60%_at_50%_116%,#ff4d31,rgba(255,77,49,0.8)_34%,rgba(255,77,49,0.36)_62%,transparent_82%)] px-4 pt-32 pb-28 text-center text-white sm:px-6 md:px-8 md:pt-40 md:pb-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-80 [background:linear-gradient(rgba(255,255,255,0.19)_1px,transparent_1px)_50%_0/46px_46px,linear-gradient(90deg,rgba(255,255,255,0.19)_1px,transparent_1px)_50%_0/46px_46px] [mask-image:radial-gradient(56%_80%_at_50%_40%,transparent_52%,black_92%)]"
        />
        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/portfolio"
            className="inline-flex min-h-11 items-center font-medium text-neutral-200 transition-colors hover:text-white"
          >
            All projects
          </Link>
          <h1 className="mx-auto mt-2 max-w-[960px] text-[clamp(2.5rem,5.6vw,5rem)] leading-none font-medium tracking-[-0.05em] text-balance">
            {title}
          </h1>
          <p className="mt-6 flex flex-wrap justify-center gap-x-[26px] gap-y-2 text-lg text-neutral-200">
            {facts.map((f, i) => (
              <span key={f} className={i === 0 ? "font-semibold text-white" : undefined}>
                {f}
              </span>
            ))}
            <span className="inline-flex items-center gap-2.5">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[#ff4d31]" />
              {status}
            </span>
          </p>
        </div>
      </section>

      <section
        className={cn(
          lightBand,
          "bg-[linear-gradient(var(--color-cream-50),var(--color-cream-100)_620px)] pt-7 md:pt-14 dark:bg-none",
        )}
      >
        <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
          <div>
            <Showcase key={p.slug} project={p} />

            <div className={cn(panel, "mt-6 px-6 md:px-11")}>
              <Story title="The problem">
                <p>{p.challenge}</p>
              </Story>
              <Story title="The solution">
                <p>{p.solution}</p>
                <ul className="mt-5 text-[17px] font-medium text-neutral-950 dark:text-white">
                  {points.map((x) => (
                    <li key={x} className="flex items-center gap-3 py-1.5">
                      <Check aria-hidden className="h-[18px] w-[18px] shrink-0 text-[#e8462c]" />
                      {x}
                    </li>
                  ))}
                </ul>
              </Story>
            </div>
          </div>

          <aside
            aria-label="Project details"
            className={cn(panel, "px-6 py-1 md:px-7.5 lg:sticky lg:top-24")}
          >
            {p.review && (
              <Side title="Client review">
                <blockquote className="text-[21px] leading-[1.4] tracking-[-0.02em]">
                  {p.review.quote}
                </blockquote>
                <p className="mt-5 flex items-center gap-3.5">
                  {p.review.photo && (
                    <img
                      src={p.review.photo}
                      alt=""
                      className="h-13 w-13 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <span className={muted}>
                    {p.review.name}
                    <br />
                    {p.review.role}
                  </span>
                </p>
              </Side>
            )}

            <Side title="About the company">
              <p className={muted}>{p.about ?? `${p.industry}, ${p.location}.`}</p>
              {site && (
                <a
                  href={site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-block font-semibold underline underline-offset-4 transition-colors hover:text-[#e8462c]"
                >
                  {new URL(site).host.replace(/^www\./, "")}
                </a>
              )}
            </Side>

            {p.integrations ? (
              <Side title="Integrations">
                <ul>
                  {p.integrations.map((x) => {
                    const Icon = integrationIcon[x] ?? Plug;
                    return (
                      <li key={x} className="flex items-center gap-3 py-1.5 font-medium">
                        <DrawTile className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] tile-cream">
                          <Icon aria-hidden className="h-[18px] w-[18px]" />
                        </DrawTile>
                        {x}
                      </li>
                    );
                  })}
                </ul>
              </Side>
            ) : (
              <Side title="Built with">
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((x) => (
                    <li
                      key={x}
                      className="rounded-full bg-neutral-100 px-3 py-1.5 text-sm font-medium dark:bg-white/10"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </Side>
            )}

            <Side title={p.notes ? "Notes" : "What we did"}>
              <ul className={muted}>
                {(p.notes ?? p.services).map((x) => (
                  <li key={x} className="py-1.5">
                    {x}
                  </li>
                ))}
              </ul>
            </Side>
          </aside>
        </div>

        <nav
          aria-label="More projects"
          className="mx-auto mt-14 flex max-w-7xl justify-between gap-8 px-2"
        >
          {(
            [
              ["Previous", prev],
              ["Next", next],
            ] as const
          ).map(([label, x]) => (
            <Link
              key={label}
              to="/portfolio/$slug"
              params={{ slug: x.slug }}
              className={cn("group min-h-11", muted, label === "Next" && "text-right")}
            >
              {label}
              <span className="mt-1 block text-[22px] leading-[1.2] font-medium tracking-[-0.03em] text-neutral-950 transition-colors group-hover:text-[#e8462c] md:text-[30px] dark:text-white">
                {x.name}
              </span>
            </Link>
          ))}
        </nav>
      </section>
    </PageShell>
  );
}
