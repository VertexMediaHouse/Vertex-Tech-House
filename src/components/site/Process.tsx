import { motion, useReducedMotion } from "framer-motion";
import { Bell, Check, Headphones, LayoutGrid } from "lucide-react";
import { darkBand, h2 } from "@/components/home/ui";
import { DrawTile } from "@/components/site/DrawTile";

const steps = [
  [LayoutGrid, "Shared workspace", "You see the same tasks and files our team sees."],
  [Bell, "Weekly updates", "What was done, what is next and what we need from you."],
  [Check, "Milestone sign-offs", "A demo at each stage. Nothing moves on until you approve it."],
  [
    Headphones,
    "Training and support",
    "We train your team at launch and stay on as the system grows.",
  ],
] as const;

/** Black band: how every project is run, in four steps joined by a line. */
export function Process() {
  const reduce = useReducedMotion();
  return (
    <section className={darkBand}>
      <div className="mx-auto max-w-7xl">
        <h2 className={h2}>Every project runs the same way</h2>
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* the line the steps sit on, drawn left to right as the band comes into view */}
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute top-5 right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-[#ff4d31] via-[#ff4d31]/40 to-transparent lg:block"
          />
          {steps.map(([Icon, title, body], i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.15 + i * 0.2, duration: 0.5 }}
              className="relative"
            >
              <DrawTile className="grid h-10 w-10 place-items-center rounded-xl tile-cream">
                <Icon className="h-4 w-4" aria-hidden />
              </DrawTile>
              <h3 className="mt-5 text-xl font-medium tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-neutral-400">{body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
