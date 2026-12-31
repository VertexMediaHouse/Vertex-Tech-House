import { cn } from "@/lib/utils";

// Real clients, from the portfolio and the existing logo row.
const clients = [
  "Selverra Jewellers",
  "Parkan Group",
  "Rentre",
  "Dispo With Don",
  "Luxerefy",
  "FCD Drywall",
  "GBV Legacy Group",
  "Quick Close Property Solutions",
  "VRG Bio Pharma",
  "HireBound",
  "Carillon Parc",
  "AccRuvia",
];

/** Client names drifting sideways in pill "wordmarks"; pauses on hover. */
export function ClientMarquee({ caption }: { caption: string }) {
  return (
    <>
      <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">{caption}</p>
      <div className="relative -mx-4 mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:-mx-6 md:-mx-8">
        <div className="flex w-max motion-safe:animate-[marquee_50s_linear_infinite] motion-safe:hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
              {clients.map((c, i) => (
                <li
                  key={c}
                  className={cn(
                    "rounded-full border border-white bg-gradient-to-b from-white to-neutral-100 px-7 py-3.5 text-xl whitespace-nowrap text-neutral-900 shadow-[0_6px_16px_-8px_rgba(0,0,0,0.25)] ring-1 ring-black/5 md:text-2xl dark:border-white/10 dark:from-white/10 dark:to-white/[0.03] dark:text-neutral-100",
                    // vary the weight so the row reads like a set of wordmarks
                    ["font-normal", "font-semibold tracking-tight", "font-medium"][i % 3],
                  )}
                >
                  {c}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
