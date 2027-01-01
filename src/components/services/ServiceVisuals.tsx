import type * as React from "react";
import { cn } from "@/lib/utils";
import { h2, lede } from "@/components/home/ui";
export { LiveApp as HeroApp } from "@/components/site/Showcase";

/* ---------- section wrapper: a rounded band with a centred heading ---------- */

const bandBase =
  "relative z-10 -mt-10 w-full scroll-mt-24 overflow-clip rounded-t-[2.5rem] px-4 pt-20 pb-28 sm:px-6 md:-mt-12 md:rounded-t-[3rem] md:px-8 md:pt-28 md:pb-36";

/** Band colours used on the service pages, so neighbouring bands always differ. */
export const tones = {
  white: "bg-cream-50 text-neutral-950 dark:bg-neutral-900 dark:text-white",
  grey: "bg-neutral-100 text-neutral-950 dark:bg-neutral-950 dark:text-white",
  black: "dark bg-black text-white",
};

export function SectionWrap({
  id,
  title,
  subtitle,
  tone = "grey",
  children,
}: {
  id?: string;
  title: React.ReactNode;
  subtitle?: string;
  tone?: keyof typeof tones;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(bandBase, tones[tone])}>
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 md:mb-16">
          <h2 className={cn(h2, "[&_span]:text-inherit")}>{title}</h2>
          {subtitle && <p className={lede}>{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

// Where a pinned card sits below the fixed navbar.
export const PIN_TOP = 112;
