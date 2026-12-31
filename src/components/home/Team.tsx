import { cn } from "@/lib/utils";
import { h2, lede, lightBand } from "./ui";

// TODO(content): swap the initials for photos of Dhrumil and Hardik.
const team = [
  {
    name: "Dhrumil Sanghvi",
    role: "Founder",
    line: "He takes your first call, maps your process and scopes the system.",
    tint: "from-[#ff4d31]/25 to-[#ff4d31]/70",
  },
  {
    name: "Hardik Kansara",
    role: "CTO",
    line: "He leads every build, from the first data model to launch day and after.",
    tint: "from-neutral-200 to-neutral-400 dark:from-neutral-700 dark:to-neutral-500",
  },
];

export function Team() {
  return (
    <section id="about" className={cn(lightBand, "scroll-mt-16")}>
      <div className="mx-auto max-w-7xl">
        <h2 className={h2}>You work with the two people who build it</h2>
        <p className={lede}>
          No account managers and no handoffs. We map your process first, show a demo at every
          milestone, and stay on after launch.
        </p>
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {team.map((p) => (
            <li
              key={p.name}
              className={cn("flex min-h-80 flex-col rounded-[2rem] bg-gradient-to-b p-3", p.tint)}
            >
              <span
                aria-hidden
                className="grid flex-1 place-items-center py-12 text-7xl font-medium tracking-[-0.05em] text-white/80"
              >
                {p.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <div className="rounded-[1.4rem] bg-white/95 p-5 text-neutral-950">
                <p className="flex items-baseline justify-between gap-4">
                  <span className="text-2xl font-medium tracking-[-0.03em]">{p.name}</span>
                  <span className="text-sm font-semibold">{p.role}</span>
                </p>
                <p className="mt-1 text-neutral-600">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
