import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

/*
 * Shared classes for the home page bands. The page alternates black bands and light bands; each
 * band after the hero has rounded top corners and slides up over the one before it.
 * Black bands carry the `dark` class, so anything inside renders its dark styles in either theme.
 */

/** orange pill button with a soft orange shadow */
export const orangeBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#ff4d31] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(255,77,49,0.75)] transition-colors hover:bg-[#e8462c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d31]";

const band =
  "relative z-10 -mt-10 rounded-t-[2.5rem] px-4 sm:px-6 md:-mt-12 md:rounded-t-[3rem] md:px-8";

export const darkBand = `dark ${band} bg-black pt-20 pb-28 text-white md:pt-28 md:pb-36`;

export const lightBand = `${band} bg-white pt-20 pb-28 text-neutral-950 md:pt-28 md:pb-36 dark:bg-neutral-900 dark:text-white`;

export const h2 =
  "text-center text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl md:text-[4rem]";

export const lede =
  "mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-balance text-neutral-600 dark:text-neutral-400";

/** card title, medium weight like the headings */
export const h3 = "text-2xl leading-tight font-medium tracking-[-0.03em]";

/** small orange-tinted icon tile */
export const iconTile =
  "grid shrink-0 place-items-center rounded-xl bg-[#ff4d31]/10 text-[#ff4d31] dark:bg-[#ff4d31]/15";

/** Reveals `text` word by word while `run` is true. Shows it whole when motion is reduced. */
export function useStream(text: string, run: boolean, msPerWord = 45) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const total = words.length;
  // the count is stored with its text, so a new text never shows the old text's progress
  const [st, setSt] = useState({ text, n: 0 });
  const n = st.text === text ? st.n : 0;
  useEffect(() => {
    if (!run) return setSt({ text, n: 0 });
    if (reduce) return setSt({ text, n: total });
    setSt({ text, n: 0 });
    const id = setInterval(
      () => setSt((s) => ({ text, n: Math.min((s.text === text ? s.n : 0) + 1, total) })),
      msPerWord,
    );
    return () => clearInterval(id);
  }, [run, text, total, reduce, msPerWord]);
  return { shown: words.slice(0, n).join(" "), done: n >= total };
}

/** Eases from the last shown number to `value` whenever it changes. */
export function useCountUp(value: number, seconds = 0.6) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const last = useRef(value);
  useEffect(() => {
    if (reduce) {
      last.current = value;
      return setShown(value);
    }
    const run = animate(last.current, value, {
      duration: seconds,
      ease: "easeOut",
      onUpdate: (v) => {
        last.current = v;
        setShown(v);
      },
    });
    return () => run.stop();
  }, [value, seconds, reduce]);
  return shown;
}
