import { useEffect, useRef } from "react";
import type * as React from "react";
import { useInView } from "framer-motion";

/**
 * Icon tile whose icon pops in and draws its strokes the first time it scrolls into view, then
 * tilts on hover (of the tile or a `.group` parent). Animation lives under `[data-draw]` in styles.css.
 */
export function DrawTile({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  // pathLength=1 lets one dash length fit every stroke, whatever its real length. Runs every
  // render so a swapped-in icon gets it too.
  useEffect(() => {
    ref.current?.querySelectorAll("svg *").forEach((el) => el.setAttribute("pathLength", "1"));
  });
  return (
    <span ref={ref} className={className} style={style} data-draw={inView ? "in" : "out"}>
      {children}
    </span>
  );
}
