import type * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Black hero for inner pages: faint grid, centred title, and an orange glow rising from the
 * bottom edge. `visual` sits under the copy (a live app, a screenshot) and the next band slides
 * up over the hero's bottom padding.
 */
export function PageHero({
  eyebrow,
  title,
  children,
  visual,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="dark relative -mt-24 overflow-hidden bg-black px-4 pt-36 pb-28 text-white sm:px-6 md:px-8 md:pt-44 md:pb-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:58px_58px] [background-position:center_top] [mask-image:linear-gradient(90deg,transparent,black_10%,black_28%,transparent_42%,transparent_58%,black_72%,black_90%,transparent),linear-gradient(black_10%,black_60%,transparent_85%)] [mask-composite:intersect]"
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 bg-[radial-gradient(ellipse_45%_55%_at_50%_100%,rgba(255,77,49,0.6),rgba(255,77,49,0.15)_60%,transparent)]",
          visual ? "h-[70%]" : "h-[55%]",
        )}
      />
      <div className="relative mx-auto max-w-4xl text-center">
        {eyebrow && (
          <p className="mx-auto mb-6 w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-neutral-300">
            {eyebrow}
          </p>
        )}
        <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5.25rem]">
          {title}
        </h1>
        {children}
      </div>
      {visual && <div className="relative mx-auto mt-14 max-w-5xl md:mt-20">{visual}</div>}
    </section>
  );
}

/** Subtitle under a PageHero title. */
export const heroLede =
  "mx-auto mt-6 max-w-xl text-lg leading-relaxed text-balance text-neutral-300";

/** Secondary button on black. */
export const ghostBtn =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-neutral-900 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-neutral-800";
