import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { LogoLockup } from "./Logo";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BROCHURE, calTrigger, WHATSAPP_URL } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { serviceList } from "@/components/services/ServicePage";
import { orangeBtn } from "@/components/home/ui";

// Home sections are plain anchors so they work from every page.
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/#industries" },
  { label: "Savings", href: "/#savings" },
  { label: "AI", href: "/#ai" },
  { label: "About", href: "/#about" },
  { label: "Portfolio", href: "/portfolio" },
];

const mobileLink =
  "block rounded-xl px-3 py-3 text-[15px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const close = () => setMobileOpen(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const section = useHomeSection(path === "/");
  const current = (href: string) =>
    path === "/"
      ? href === (section ? `/#${section}` : "/")
      : href !== "/" && path.startsWith(href);

  return (
    <header className="dark sticky top-0 z-50 h-24 w-full border-b border-white/5 bg-black/75 px-4 text-white backdrop-blur-xl sm:px-6 md:px-8">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4"
      >
        <Link to="/" aria-label="Vertex Tech House home" className="flex shrink-0 items-center">
          <LogoLockup />
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-neutral-900/80 p-1.5 text-[15px] lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-current={current(l.href) ? "page" : undefined}
                className={cn(
                  "relative block rounded-full px-5 py-2.5 font-medium text-neutral-300 transition-colors hover:text-white",
                  current(l.href) && "text-neutral-950 hover:text-neutral-950",
                )}
              >
                {current(l.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={cn(orangeBtn, "hidden px-6 py-3 text-[15px] lg:inline-flex")}
          {...calTrigger}
        >
          Book a discovery call
        </button>

        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] overflow-y-auto rounded-l-3xl sm:w-96">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {navLinks.map((l) => (
                  <a key={l.label} href={l.href} onClick={close} className={mobileLink}>
                    {l.label}
                  </a>
                ))}
                <div className="my-2 h-px bg-neutral-200 dark:bg-white/10" />
                <p className="px-3 pt-2 pb-1 text-sm text-neutral-500 dark:text-neutral-400">
                  Services
                </p>
                {serviceList.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onClick={close}
                    className={mobileLink}
                  >
                    {s.name}
                  </Link>
                ))}
                <a
                  href={BROCHURE.href}
                  download={BROCHURE.download}
                  onClick={close}
                  className={mobileLink}
                >
                  Company profile (PDF)
                </a>
                <button
                  type="button"
                  className={cn(orangeBtn, "mt-4")}
                  onClick={close}
                  {...calTrigger}
                >
                  Book a discovery call
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-3 text-[15px] font-semibold text-white hover:bg-green-700"
                >
                  WhatsApp
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

const SECTIONS = ["industries", "savings", "ai", "about"];

/** On the home page, the id of the section under the top third of the screen ("" at the top). */
function useHomeSection(on: boolean) {
  const [id, setId] = React.useState("");
  React.useEffect(() => {
    if (!on) return setId("");
    const check = () => {
      let cur = "";
      for (const s of SECTIONS) {
        const el = document.getElementById(s);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 3) cur = s;
      }
      setId(cur);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [on]);
  return id;
}
