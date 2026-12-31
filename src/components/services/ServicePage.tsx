import type * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { calTrigger } from "@/lib/contact";
import { PageShell } from "@/components/site/PageShell";
import { PageHero, ghostBtn, heroLede } from "@/components/site/PageHero";
import { ClientMarquee } from "@/components/home/Clients";
import { h2, lede, orangeBtn } from "@/components/home/ui";
import { projectBySlug } from "@/components/portfolio/projects";
import { ErpModules } from "./ErpModules";
import { CrmModules } from "./CrmModules";
import { AutomationBuild } from "./AutomationBuild";
import { DashboardView, RaasModules } from "./RaasModules";
import { RaasReplace } from "./RaasReplace";
import type { ClosingCTA } from "@/components/site/Footer";
import { HeroApp, SectionWrap, tones } from "./ServiceVisuals";

/**
 * The service pages (/services/$slug), as alternating rounded bands:
 * black hero with the product running under the title → clients and client work → modules
 * → what's included (black) → FAQ and other services → booking in the footer.
 */

export type ServiceSlug = "raas" | "crm" | "erp" | "automation";

type Service = {
  slug: ServiceSlug;
  name: string;
  /** short name for the footer */
  label: string;
  blurb: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  accent: string;
  intro: string;
  cta: string;
  booking: ClosingCTA;
  /** replaces the live app on the right of the hero */
  hero?: React.ComponentType;
  /** portfolio projects that used this service */
  work: string[];
  /** screenshots of client builds that have no portfolio page */
  shots?: { src: string; title: string; caption: string }[];
  /** the module scroll stack, and anything that follows it */
  after?: React.ComponentType;
  deliverables: { title: string; description: string }[];
  faqs: [string, string][];
};

const o = (t: string) => <span className="text-[#ff4d31]">{t}</span>;

export const services: Record<ServiceSlug, Service> = {
  automation: {
    slug: "automation",
    name: "Business Automation",
    label: "Automation",
    blurb: "Workflows that take repetitive work off your team.",
    summary:
      "n8n workflows and AI agents that capture leads, follow up, sync data and send reports, so your team stops doing a system's job.",
    metaTitle: "Business Automation Services | Vertex Tech House",
    metaDescription:
      "We design and build business automation with n8n and AI: workflows, lead follow-up, data sync and integrations that take repetitive manual work off your team.",
    title: "Let the system do",
    accent: "the repetitive work.",
    intro:
      "We design and build automation systems that take repetitive work off your team and connect the tools your business already runs on, from lead follow-up to weekly reporting.",
    cta: "Book a call",
    booking: {
      title: <>Find out what {o("to automate first.")}</>,
      subtitle:
        "Book a free call. We'll look at how your team works and tell you what's worth automating, what it would take and what it would save.",
    },
    work: ["effinanceforacc-mailer"],
    shots: [
      {
        src: "/assets/imgs/Construction_Automation.png",
        title: "Construction work orders",
        caption:
          "Work orders read from email and filed to a sheet and CompanyCam with their photos. New leads are pulled from Google Maps and texted through GoHighLevel.",
      },
      {
        src: "/assets/imgs/BulkEmail_Automation.png",
        title: "Bulk email engine",
        caption: "Segmented outreach with personalisation and delivery optimisation built in.",
      },
    ],
    after: AutomationBuild,
    deliverables: [
      {
        title: "Workflow automation",
        description:
          "Multi-step processes in n8n that run on a trigger or schedule: onboarding, approvals, handovers.",
      },
      {
        title: "Lead automation",
        description: "Every form, call and DM captured, enriched and routed in seconds.",
      },
      {
        title: "Sales automation",
        description: "Deals created, owners assigned and follow-ups sent on schedule.",
      },
      {
        title: "Data synchronisation",
        description: "Records kept identical across your CRM, sheets and other tools.",
      },
      {
        title: "Documents & reports",
        description: "Quotes, contracts and reports generated and filed automatically.",
      },
      {
        title: "AI-powered workflows",
        description:
          "AI agents that read, sort and draft, with a person approving where it counts.",
      },
      {
        title: "AI voice agents",
        description:
          "Agents that answer inbound calls, qualify leads and book meetings, with every call logged to your CRM.",
      },
      {
        title: "Outbound campaigns",
        description: "Enriched lead lists, personalised sequences and automated follow-ups.",
      },
    ],
    faqs: [
      [
        "Which tools do you build automations with?",
        "Mostly n8n, and Zapier or Make when your team already uses them. We connect the tools you have instead of replacing them.",
      ],
      [
        "How long does it take?",
        "Most workflows go live within 1–2 weeks, depending on how many tools and edge cases are involved.",
      ],
      [
        "What if something breaks?",
        "Every flow is tested against real data and edge cases before launch, and post-launch support is included so issues get fixed quickly.",
      ],
      [
        "Do we own the workflows?",
        "Yes. Everything runs in your accounts, with full docs and a handover walkthrough. No lock-in to us.",
      ],
    ],
  },
  raas: {
    slug: "raas",
    name: "RaaS: Result as a Service",
    label: "RaaS",
    blurb: "Our own system: the whole business, marketing to accounts, in one place.",
    summary:
      "Our own business operating system. WhatsApp, CRM, GST accounts, inventory and HR in one platform, with AI that does the daily work.",
    metaTitle: "RaaS: Result as a Service | AI Business Operating System | Vertex Tech House",
    metaDescription:
      "RaaS runs the whole business in one AI-powered platform: WhatsApp and Google marketing, CRM, GST accounting, inventory, HR and payroll. Built for India, priced on results.",
    title: "One system for",
    accent: "your whole business.",
    intro:
      "RaaS is our own platform. Marketing, sales, GST accounts, stock and your team run in one place, with AI replying to customers and posting the books. You pay for results, not seats.",
    cta: "Book a demo",
    booking: {
      title: <>See your business {o("run on RaaS.")}</>,
      subtitle:
        "Book a free demo. We'll show RaaS on a business like yours and tell you which modules to switch on first.",
    },
    hero: () => (
      <div className="h-[440px] md:h-[600px]">
        <DashboardView />
      </div>
    ),
    // TODO(content): add RaaS customers once they're happy to be named.
    work: [],
    after: () => (
      <>
        <RaasModules />
        <RaasReplace />
      </>
    ),
    deliverables: [
      {
        title: "AI marketing inbox",
        description:
          "WhatsApp, social, Google and email in one inbox, with AI replies around the clock.",
      },
      {
        title: "Sales CRM",
        description: "Every lead from every source in one pipeline, with quotes and follow-ups.",
      },
      {
        title: "GST accounting",
        description: "Invoices, payments, bank matching and reports, ready for your CA to review.",
      },
      {
        title: "Inventory",
        description: "Stock across godowns, low-stock alerts, purchase orders and deliveries.",
      },
      {
        title: "HR & payroll",
        description: "Attendance, leave, payroll and KPIs, posted straight to the books.",
      },
      {
        title: "Ask RaaS",
        description: "An AI assistant that answers questions about your business from live data.",
      },
    ],
    faqs: [
      [
        "What does Result as a Service mean?",
        "SaaS sells you features. RaaS is priced on results: a subscription plus a fee for each counted result, such as a qualified lead.",
      ],
      [
        "Is it built for Indian businesses?",
        "Yes. GST invoices and returns, rupees, Indian payroll and books you can share with your CA, in English, Hindi and Gujarati.",
      ],
      [
        "Do I have to use every module?",
        "No. Start with the module you need most, like WhatsApp and CRM, and switch on accounts, inventory or HR when you're ready.",
      ],
      [
        "Is my data separate from other businesses?",
        "Yes. Every business's data is isolated at the database level, and team roles control who sees what.",
      ],
    ],
  },
  erp: {
    slug: "erp",
    name: "ERP Systems",
    label: "ERP",
    blurb: "Finance, stock, sales and people in one system.",
    summary:
      "Custom ERP systems that bring finance, inventory, sales, purchasing and HR into one place, with live visibility across every department.",
    metaTitle: "Custom ERP Development | Vertex Tech House",
    metaDescription:
      "Custom ERP systems that bring finance, inventory, sales, purchasing and HR into one place, with real-time reporting and automation built in.",
    title: "Every department",
    accent: "on the same numbers.",
    intro:
      "We design and build ERP systems around how your business actually runs, bringing finance, stock, sales and people into one place with live visibility across every department.",
    cta: "Book a call",
    booking: {
      title: <>Let's map {o("your operations.")}</>,
      subtitle:
        "Book a free call. Walk us through how the business runs today and we'll outline what your ERP should cover first.",
    },
    // TODO(content): add client ERP builds; Vertex OS is our own.
    work: ["vertex-os"],
    after: ErpModules,
    deliverables: [
      {
        title: "Finance & invoicing",
        description: "Invoices, payments and cash flow, created from orders without re-typing.",
      },
      {
        title: "Inventory",
        description: "Live stock levels across locations, with reorder alerts before you run out.",
      },
      {
        title: "Sales & orders",
        description: "Quotes, orders and deliveries tracked from first price to final payment.",
      },
      {
        title: "HR & payroll",
        description: "Staff records, leave and payroll runs without the spreadsheet.",
      },
      {
        title: "Reporting & dashboards",
        description: "Real-time views for each team and one clear view for leadership.",
      },
      {
        title: "Operations & automation",
        description: "Approvals, alerts and handovers that run themselves on n8n workflows.",
      },
    ],
    faqs: [
      [
        "Will it fit how we work?",
        "That's the point of a custom build. We map each department first, then build the modules you need and leave out the rest.",
      ],
      [
        "Can you move our data out of spreadsheets?",
        "Yes. Data migration is part of every rollout: we clean, validate and import your existing records.",
      ],
      [
        "Can it connect to our other tools?",
        "Yes. Through APIs and n8n workflows the ERP can sync with your CRM, accounting, email and other systems.",
      ],
      [
        "How do you avoid disrupting the business?",
        "We roll out in stages, test real scenarios with your team and train every role before go-live.",
      ],
    ],
  },

  crm: {
    slug: "crm",
    name: "CRM Development",
    label: "CRM",
    blurb: "Every lead, deal and follow-up in one place.",
    summary:
      "A CRM built around how your team sells. Every lead captured, every follow-up sent and every deal visible from first contact to close.",
    metaTitle: "Custom CRM Development | Vertex Tech House",
    metaDescription:
      "Custom CRM systems built around your sales process: lead management, pipelines, follow-ups, reporting and automation, with no per-seat fees.",
    title: "Every lead, deal and follow-up,",
    accent: "where your team can see it.",
    intro:
      "We build CRMs around how your team sells, so every lead is captured, every follow-up happens and every deal is visible from first contact to close.",
    cta: "Book a call",
    booking: {
      title: <>Let's build {o("your CRM.")}</>,
      subtitle:
        "Book a free call. We'll look at how your team sells today and outline the CRM that fits it.",
    },
    work: ["vertex-reality", "selverra", "luxerefy"],
    after: CrmModules,
    deliverables: [
      {
        title: "Lead management",
        description: "Leads from every channel captured, scored and assigned automatically.",
      },
      {
        title: "Sales pipeline",
        description: "Your stages on one board, with deal values and next steps at a glance.",
      },
      {
        title: "Follow-ups & tasks",
        description: "Reminders, sequences and to-dos, so no lead waits on someone's memory.",
      },
      {
        title: "Customer communication",
        description: "Email and WhatsApp conversations logged against the right contact.",
      },
      {
        title: "Reporting & analytics",
        description: "Live revenue, conversion and activity dashboards for the whole team.",
      },
      {
        title: "Integrations",
        description: "Connected to your email, calendar, website forms and n8n workflows.",
      },
    ],
    faqs: [
      [
        "Why not use an off-the-shelf CRM?",
        "If one fits, use it. We build when your process doesn't fit the template or per-seat pricing adds up: your stages, fields and rules, with no per-seat fees.",
      ],
      [
        "Can you migrate our existing data?",
        "Yes. We move your data out of spreadsheets or your old CRM, clean it up and import it.",
      ],
      [
        "Will my team actually use it?",
        "We design it with them, keep it to what they need and train everyone at launch so adoption sticks.",
      ],
      [
        "Does it connect to email and WhatsApp?",
        "Yes. Email, calendar, WhatsApp, website forms and n8n workflows can all feed the CRM.",
      ],
    ],
  },
};

export const serviceList = [services.raas, services.crm, services.erp, services.automation];

function Hero({ s }: { s: Service }) {
  return (
    <PageHero
      eyebrow={s.name}
      title={
        <>
          {s.title} <span className="text-neutral-400">{s.accent}</span>
        </>
      }
      visual={s.hero ? <s.hero /> : <HeroApp app={s.slug} />}
    >
      <p className={heroLede}>{s.intro}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className={orangeBtn} {...calTrigger}>
          {s.cta}
        </button>
        <a href="#included" className={ghostBtn}>
          What's included
        </a>
      </div>
    </PageHero>
  );
}

const band =
  "relative z-10 -mt-10 w-full scroll-mt-24 rounded-t-[2.5rem] px-4 pt-20 pb-28 sm:px-6 md:-mt-12 md:rounded-t-[3rem] md:px-8 md:pt-28 md:pb-36";
const muted = "text-neutral-600 dark:text-neutral-400";

/** First band: who we've built for, then the client work that used this service. */
function Work({ s }: { s: Service }) {
  const items = s.work.map((slug) => projectBySlug[slug]);
  return (
    <section id="work" className={cn(band, tones.white, "pt-10 md:pt-12")}>
      <ClientMarquee caption="Businesses we've built for" />
      {(items.length > 0 || s.shots) && (
        <div className="mx-auto mt-24 max-w-7xl md:mt-32">
          <h2 className={h2}>Built and running</h2>
          <p className={lede}>
            These are live. Open one to see the problem it solved and what we built.
          </p>
          {s.shots && (
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {s.shots.map((x) => (
                <figure
                  key={x.src}
                  className="rounded-[1.75rem] bg-neutral-100 p-2 dark:bg-white/[0.06]"
                >
                  <a
                    href={x.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-[1.35rem] bg-white"
                  >
                    <img
                      src={x.src}
                      alt={`n8n workflow: ${x.title}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover object-left-top"
                    />
                    <span className="sr-only"> (opens full size in a new tab)</span>
                  </a>
                  <figcaption className="p-4 pt-5">
                    <span className="block text-xl font-medium tracking-[-0.02em]">{x.title}</span>
                    <span className={cn("mt-1 block", muted)}>{x.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          {items.length > 0 && (
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {items.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: p.slug }}
                    className="group flex h-full flex-col rounded-[1.75rem] bg-neutral-100 p-6 transition-colors hover:bg-neutral-200/70 dark:bg-white/[0.06] dark:hover:bg-white/10"
                  >
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {p.industry}
                    </span>
                    <span className="mt-2 text-2xl font-medium tracking-[-0.03em]">{p.name}</span>
                    <span className={cn("mt-2 flex-1 leading-relaxed", muted)}>{p.summary}</span>
                    <span className="mt-6 grid h-10 w-10 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950">
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

function Included({ s }: { s: Service }) {
  return (
    <SectionWrap id="included" tone="black" title="What's included" subtitle={s.summary}>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.deliverables.map((d, i) => (
          <li
            key={d.title}
            className="rounded-[1.75rem] border border-white/10 bg-neutral-900/70 p-6"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#ff4d31] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent)] text-sm font-semibold tabular-nums shadow-[0_6px_18px_-6px_rgba(255,77,49,0.9)]">
              {i + 1}
            </span>
            <h3 className="mt-5 text-xl font-medium tracking-[-0.02em]">{d.title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-400">{d.description}</p>
          </li>
        ))}
      </ol>
    </SectionWrap>
  );
}

/** Last band before the footer: questions, then the other services. */
function Faq({ s }: { s: Service }) {
  return (
    <section className={cn(band, tones.white)}>
      <div className="mx-auto max-w-3xl">
        <h2 className={h2}>Questions</h2>
        <Accordion type="single" collapsible className="mt-10">
          {s.faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q} className="border-neutral-200 dark:border-white/10">
              <AccordionTrigger className="text-left text-base font-semibold md:text-lg">
                {q}
              </AccordionTrigger>
              <AccordionContent className={cn("text-base", muted)}>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mx-auto mt-24 max-w-7xl md:mt-32">
        <h2 className={cn(h2, "md:text-5xl")}>Works with</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {serviceList
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: x.slug }}
                  className="group flex h-full items-end justify-between gap-6 rounded-[1.75rem] bg-neutral-100 p-6 transition-colors hover:bg-neutral-200/70 dark:bg-white/[0.06] dark:hover:bg-white/10"
                >
                  <span>
                    <span className="block text-2xl font-medium tracking-[-0.03em]">{x.label}</span>
                    <span className={cn("mt-1 block", muted)}>{x.blurb}</span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-[#ff4d31] dark:bg-white dark:text-neutral-950">
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = services[slug];
  const After = s.after;
  return (
    <PageShell cta={s.booking}>
      <Hero s={s} />
      <Work s={s} />
      {After && <After />}
      <Included s={s} />
      <Faq s={s} />
    </PageShell>
  );
}
