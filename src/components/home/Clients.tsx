import { cn } from "@/lib/utils";

/*
 * Real clients, from the portfolio and the existing logo row, as their own logos. Logos come from
 * the client projects. FCD Drywall uses a type-only wordmark on its own site, so it shows its name
 * as text in Impact capitals, as on drywallfcdinc.com.
 *
 * tone: "ink" = dark logo on transparent, turned white in dark mode; "pale" = light logo on
 * transparent, turned black in light mode; "paper" = logo on an opaque white background, blended
 * away on the tile (inverted in dark mode). `mark` = a square icon, shown with the name beside it.
 */
type Client = {
  name: string;
  src?: string;
  darkSrc?: string;
  tone?: "ink" | "pale" | "paper";
  mark?: boolean;
  /** classes for a type-only wordmark, when the client's own lettering differs from ours */
  type?: string;
};

const clients: Client[] = [
  { name: "Selverra Jewellers", src: "/assets/clients/selverra.png" },
  {
    name: "Parkan Group",
    src: "/assets/clients/parkan.png",
    darkSrc: "/assets/clients/parkan-white.png",
  },
  { name: "Rentre", src: "/assets/clients/rentre.png", mark: true },
  { name: "AccRuvia", src: "/assets/clients/accruvia.png", tone: "ink" },
  { name: "GBV Legacy Group", src: "/assets/clients/gbv.png", tone: "pale" },
  { name: "Luxerefy", src: "/assets/clients/luxerefy.png", tone: "paper" },
  { name: "Quick Close Property Solutions", src: "/assets/clients/qcps.png" },
  { name: "VRG Bio Pharma", src: "/assets/imgs/vrg.png", tone: "ink" },
  { name: "Effinanceforacc", src: "/assets/clients/effinanceforacc.png", mark: true },
  { name: "HireBound", src: "/assets/imgs/hirebound.png", tone: "ink" },
  {
    name: "FCD Drywall",
    type: "font-['Impact','Arial_Narrow',sans-serif] text-2xl font-normal uppercase tracking-[0.02em] md:text-[1.75rem]",
  },
  { name: "Carillon Parc", src: "/assets/imgs/carillon.png", tone: "ink" },
  {
    name: "Vertex Media House",
    src: "/assets/vmh/logo-on-light.png",
    darkSrc: "/assets/vmh/logo-on-dark.png",
  },
  { name: "Plan Retire Travel", src: "/assets/imgs/plan.png", tone: "ink" },
];

const tile =
  "flex h-16 shrink-0 items-center gap-3 rounded-2xl bg-white px-6 shadow-[0_6px_16px_-8px_rgba(0,0,0,0.25)] ring-1 ring-black/5 md:h-20 md:px-8 dark:bg-white/[0.06] dark:ring-white/10";

function ClientLogo({ c, hidden }: { c: Client; hidden: boolean }) {
  const alt = hidden ? "" : c.name;
  if (!c.src)
    return (
      <span
        className={cn(
          "whitespace-nowrap text-neutral-900 dark:text-neutral-100",
          c.type ?? "text-xl font-semibold tracking-tight md:text-2xl",
        )}
      >
        {c.name}
      </span>
    );
  const size = c.mark
    ? "h-9 w-9 rounded-lg object-cover md:h-11 md:w-11"
    : "h-9 w-auto max-w-[11rem] rounded-md object-contain md:h-12 md:max-w-[13rem]";
  const filter =
    c.tone === "ink"
      ? "dark:brightness-0 dark:invert"
      : c.tone === "pale"
        ? "brightness-0 dark:filter-none"
        : c.tone === "paper"
          ? "mix-blend-multiply dark:mix-blend-screen dark:invert dark:hue-rotate-180"
          : "";
  return (
    <>
      <img
        src={c.src}
        alt={alt}
        loading="lazy"
        className={cn(size, filter, c.darkSrc && "dark:hidden")}
      />
      {c.darkSrc && (
        <img src={c.darkSrc} alt={alt} loading="lazy" className={cn(size, "hidden dark:block")} />
      )}
      {c.mark && (
        <span
          aria-hidden
          className="text-lg font-semibold tracking-tight whitespace-nowrap text-neutral-900 md:text-xl dark:text-neutral-100"
        >
          {c.name}
        </span>
      )}
    </>
  );
}

/** Client logos drifting sideways; pauses on hover. */
export function ClientMarquee({ caption }: { caption: string }) {
  return (
    <>
      <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">{caption}</p>
      <div className="relative -mx-4 mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:-mx-6 md:-mx-8">
        <div className="flex w-max motion-safe:animate-[marquee_60s_linear_infinite] motion-safe:hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 py-2 pr-3">
              {clients.map((c) => (
                <li key={c.name} className={tile}>
                  <ClientLogo c={c} hidden={copy === 1} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
