import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { BatteryFull, Box, Filter, ShoppingCart, Signal, Users, Wallet, Wifi } from "lucide-react";
import { calTrigger } from "@/lib/contact";
import { Fit } from "@/components/showcase/kit";
import { ErpApp } from "@/components/showcase/ErpApp";
import { orangeBtn } from "./ui";
import { DrawTile } from "@/components/site/DrawTile";

/*
 * Home hero: the promise, the five things the system runs, and the system itself: the same live
 * ERP app as the "Our edge" showcase, on a desktop screen and a phone. Both are clickable.
 */

const chips = [
  ["Leads", Filter],
  ["Orders", ShoppingCart],
  ["Stock", Box],
  ["Money", Wallet],
  ["People", Users],
] as const;

const noop = () => {};

export function Hero() {
  // the screens rise and settle while the page scrolls them into view
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "start 30%"] });
  const eased = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });
  const rotateX = useTransform(eased, [0, 1], [22, 0]);
  const scale = useTransform(eased, [0, 1], [0.88, 1]);
  const phoneY = useTransform(eased, [0, 1], [240, 0]);
  const phoneRotate = useTransform(eased, [0, 1], [8, 0]);

  return (
    <section className="dark relative -mt-24 overflow-clip bg-black px-4 pt-32 pb-20 text-white sm:px-6 md:px-8 md:pt-40 md:pb-28">
      {/* faint grid, fading out towards the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:58px_58px] [background-position:center_top] [mask-image:linear-gradient(90deg,transparent,black_10%,black_28%,transparent_42%,transparent_58%,black_72%,black_90%,transparent),linear-gradient(black_10%,black_60%,transparent_85%)] [mask-composite:intersect]"
      />

      <div className="relative mx-auto max-w-[88rem]">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5.25rem]">
            The AI operating system for your business
          </h1>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {chips.map(([label, Icon]) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-5 pl-1.5 text-[17px] font-medium"
              >
                <DrawTile className="grid h-9 w-9 place-items-center rounded-full tile-cream">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                </DrawTile>
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg text-neutral-300">
            All managed in one place, built around how you work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" className={orangeBtn} {...calTrigger}>
              Book a discovery call
            </button>
            <a
              href="#savings"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-neutral-900 px-6 py-3 text-[15px] font-semibold transition-colors hover:bg-neutral-800"
            >
              Check what you'd save
            </a>
          </div>
        </div>

        <div ref={track} className="relative mx-auto mt-16 md:mt-24">
          {/* orange glow and dome rising behind the screens */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[44rem] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_45%_at_50%_45%,rgba(255,77,49,0.55),transparent)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 left-1/2 h-[30rem] w-[110%] max-w-[46rem] -translate-x-1/2 rounded-[50%] border-t border-[#ff4d31]/80 bg-[radial-gradient(ellipse_50%_35%_at_50%_0%,rgba(255,120,90,0.5),transparent)] md:-top-24"
          />
          {/* dark slopes on both sides, so the light seems to rise from behind the screen */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-24 -left-[20%] hidden h-[40rem] w-[60%] bg-black [clip-path:polygon(0_18%,100%_62%,100%_100%,0_100%)] md:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-24 -right-[20%] hidden h-[40rem] w-[60%] bg-black [clip-path:polygon(0_62%,100%_18%,100%_100%,0_100%)] md:block"
          />

          {/* desktop app, from md up */}
          <motion.div
            style={
              reduce
                ? undefined
                : { rotateX, scale, transformPerspective: 1400, transformOrigin: "50% 0%" }
            }
            className="relative hidden md:block lg:w-[82%]"
          >
            <div className="rounded-[1.25rem] bg-white/[0.06] p-1.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] ring-1 ring-white/10">
              <div className="overflow-hidden rounded-[0.9rem] [&_.overflow-y-auto]:overflow-hidden">
                <Fit>
                  <ErpApp onPath={noop} />
                </Fit>
              </div>
            </div>
          </motion.div>

          {/* phone app: on its own on small screens, over the desktop's corner from lg up */}
          <motion.div
            style={reduce ? undefined : { y: phoneY, rotate: phoneRotate }}
            className="relative mx-auto w-full max-w-[330px] md:hidden lg:absolute lg:right-0 lg:-bottom-12 lg:block lg:w-[17rem] xl:w-[19rem]"
          >
            <div className="rounded-[46px] bg-neutral-900 p-[9px] shadow-[0_40px_100px_-20px_rgba(0,0,0,1)] ring-1 ring-white/15">
              <div className="overflow-hidden rounded-[38px] bg-white [&_.overflow-y-auto]:overflow-hidden">
                <div className="relative flex h-10 items-center justify-between px-7 text-[12px] font-semibold text-neutral-900">
                  <span>9:41</span>
                  <span className="absolute top-2.5 left-1/2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-neutral-900" />
                  <span className="flex items-center gap-1">
                    <Signal className="h-3.5 w-3.5" aria-hidden />
                    <Wifi className="h-3.5 w-3.5" aria-hidden />
                    <BatteryFull className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <Fit phone>
                  <ErpApp onPath={noop} />
                </Fit>
                <div className="flex h-6 items-center justify-center">
                  <span className="h-1 w-28 rounded-full bg-neutral-900" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
