import { Link } from "@tanstack/react-router";
import type * as React from "react";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { Logo, LogoLockup } from "./Logo";
import { BROCHURE, EMAIL, PHONE, WHATSAPP_URL } from "@/lib/contact";
import { serviceList } from "@/components/services/ServicePage";

export type ClosingCTA = { title?: React.ReactNode; subtitle?: string };

// TODO(content): confirm the office address (taken from the design PDF).
const ADDRESS = "302, Amulya Complex, Bhudarpura Road, Ambawadi, Ahmedabad, Gujarat 380006";

const heading = "text-sm text-neutral-400";
const link = "text-[15px] font-medium text-white transition-colors hover:text-[#ff4d31]";

/**
 * Black closing band on every page: the orange "book a call" card, the site links, and the
 * company name set large across the bottom. Pages can swap the card's heading and subtitle.
 */
export function Footer({
  title = "See your business as one system",
  subtitle = "Book a free discovery call. We'll map your current process and show you exactly what we'd build.",
}: ClosingCTA) {
  return (
    <footer
      id="contact"
      className="dark relative z-10 -mt-10 scroll-mt-16 overflow-hidden rounded-t-[2.5rem] bg-black px-4 pt-10 text-white sm:px-6 md:-mt-12 md:rounded-t-[3rem] md:px-8 md:pt-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#ff4d31] bg-[linear-gradient(110deg,rgba(255,255,255,0.22),transparent_55%)] p-8 text-neutral-950 sm:p-12 md:p-14">
          <Logo className="pointer-events-none absolute top-1/2 -right-20 hidden h-[135%] w-auto -translate-y-1/2 opacity-[0.12] brightness-0 md:block" />
          <h2 className="relative max-w-[13ch] text-4xl leading-[1.02] font-medium tracking-[-0.05em] sm:text-5xl md:text-[4rem] [&_span]:text-white">
            {title}
          </h2>
          <p className="relative mt-5 max-w-md text-lg leading-relaxed text-neutral-950/80">
            {subtitle}
          </p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Book on WhatsApp
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email us
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 md:grid-cols-12">
          <div className="sm:col-span-2 md:col-span-4">
            <LogoLockup />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-neutral-400">
              The AI operating system for your business. Custom CRM and ERP, designed and built in
              Ahmedabad.
            </p>
          </div>

          <nav aria-label="Platform" className="md:col-span-2">
            <h2 className={heading}>Platform</h2>
            <ul className="mt-4 space-y-3">
              {serviceList.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className={link}>
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/#ai" className={link}>
                  Ask AI
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-3">
            <h2 className={heading}>Company</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="/#about" className={link}>
                  About us
                </a>
              </li>
              <li>
                <Link to="/portfolio" className={link}>
                  Portfolio
                </Link>
              </li>
              <li>
                <a href="/#industries" className={link}>
                  Industries
                </a>
              </li>
              <li>
                <a href="/#savings" className={link}>
                  Savings calculator
                </a>
              </li>
              <li>
                <a href={BROCHURE.href} download={BROCHURE.download} className={link}>
                  Company profile (PDF)
                </a>
              </li>
              <li>
                <a
                  href="https://vertexmediahouse.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Vertex Media House ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={link}>
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={`${link} break-all`}>
                  {EMAIL}
                </a>
              </li>
              <li className="text-[15px] leading-relaxed text-neutral-400">{ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-6 text-sm text-neutral-400">
          <p>© {new Date().getFullYear()} Vertex Tech House</p>
          <a href="#" className="group flex items-center gap-3 text-white">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
              <ArrowUp className="h-4 w-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-10 pb-8 text-center text-[clamp(2.5rem,11.5vw,10.5rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap select-none md:pb-12"
      >
        Vertex Tech House
      </p>
    </footer>
  );
}
