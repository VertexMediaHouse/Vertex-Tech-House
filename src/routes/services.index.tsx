import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Boxes, Check, Kanban, LayoutGrid, Workflow } from "lucide-react";
import { calTrigger } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/site/PageShell";
import { PageHero, ghostBtn, heroLede } from "@/components/site/PageHero";
import { Process } from "@/components/site/Process";
import { ToolAssembly } from "@/components/site/ToolAssembly";
import { Showcase } from "@/components/site/Showcase";
import { ClientMarquee } from "@/components/home/Clients";
import { h2, h3, lede, lightBand, orangeBtn } from "@/components/home/ui";
import { serviceList, type ServiceSlug } from "@/components/services/ServicePage";

const description =
  "AI-powered CRM and ERP systems, RaaS and AI automation, designed to work together.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "AI CRM, ERP & Automation Services | Vertex Tech House" },
      { name: "description", content: description },
      {
        property: "og:title",
        content: "AI CRM, ERP & Automation Services | Vertex Tech House",
      },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://vertextechhouse.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://vertextechhouse.com/services" }],
  }),
  component: ServicesPage,
});

const icons: Record<ServiceSlug, React.ElementType> = {
  raas: LayoutGrid,
  crm: Kanban,
  erp: Boxes,
  automation: Workflow,
};

function ServicesPage() {
  return (
    <PageShell>
      <PageHero title="Have us build your system, or start on ours">
        <p className={heroLede}>
          Custom CRMs and ERPs shaped around how you work, automation that connects the tools you
          keep, and RaaS, our ready-made system for Indian businesses. They all share the same data.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" className={orangeBtn} {...calTrigger}>
            Book a call
          </button>
          <a href="#demos" className={ghostBtn}>
            Try the demos
          </a>
        </div>
      </PageHero>

      <section className={cn(lightBand, "pt-10 md:pt-12")}>
        <ClientMarquee caption="Businesses we've built for" />
        <div className="mx-auto mt-24 max-w-7xl md:mt-32">
          <h2 className={h2}>Four ways in, one set of data</h2>
          <p className={lede}>
            Start with the part that hurts most. Everything we build shares the same records, so the
            next piece plugs straight in.
          </p>
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {serviceList.map((s, i) => (
              <li key={s.slug}>
                <ServiceCard service={s} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Showcase />
      <ToolAssembly />
      <Process />
    </PageShell>
  );
}

function ServiceCard({
  service: s,
  index,
}: {
  service: (typeof serviceList)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const Icon = icons[s.slug];
  return (
    <Link
      to="/services/$slug"
      params={{ slug: s.slug }}
      className="group flex h-full flex-col rounded-[1.75rem] bg-white p-2 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d31] dark:bg-neutral-800 dark:ring-white/10"
    >
      {/* what you get, as cards dealt onto the table when the card scrolls in */}
      <div
        aria-hidden
        className={cn(
          "relative flex min-h-72 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[1.35rem] p-6",
          index === 0
            ? "bg-gradient-to-b from-[#ff4d31]/25 to-[#ff4d31]/5"
            : "bg-gradient-to-b from-neutral-200 to-neutral-50 dark:from-white/10 dark:to-white/[0.02]",
        )}
      >
        <span className="mb-2 grid h-12 w-12 place-items-center rounded-2xl bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-white shadow-[0_10px_24px_-8px_rgba(255,77,49,0.9)]">
          <Icon className="h-5 w-5" />
        </span>
        {s.deliverables.slice(0, 3).map((d, i) => (
          <motion.span
            key={d.title}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ delay: 0.15 + i * 0.15, type: "spring", stiffness: 260, damping: 22 }}
            className={cn(
              "flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 shadow-lg shadow-black/10 ring-1 ring-black/5 transition-transform duration-300",
              [
                "-rotate-2 group-hover:-translate-x-2",
                "translate-x-4 rotate-1",
                "-translate-x-3 -rotate-1 group-hover:translate-x-1",
              ][i],
            )}
          >
            <Check className="h-4 w-4 text-green-600" />
            {d.title}
          </motion.span>
        ))}
      </div>
      <div className="flex flex-1 items-end justify-between gap-6 p-5 pt-6">
        <div>
          <h3 className={cn(h3, "md:text-3xl")}>{s.name}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-neutral-600 dark:text-neutral-400">
            {s.summary}
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950">
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
