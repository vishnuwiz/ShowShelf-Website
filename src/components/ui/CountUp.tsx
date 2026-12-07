"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Counts from 0 to `to` the first time it is visible. Final value is in the DOM from the start for no-JS and reduced motion. */
export function CountUp({ to, decimals = 0, suffix = "", duration = 1.6 }: { to: number; decimals?: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, {
      duration, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = v.toFixed(decimals) + suffix; },
    });
    return () => c.stop();
  }, [inView, reduce, to, decimals, suffix, duration]);
  return <span ref={ref} className="tabular-nums">{to.toFixed(decimals)}{suffix}</span>;
}
