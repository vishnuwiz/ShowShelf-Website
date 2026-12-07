"use client";

import { motion } from "motion/react";
import clsx from "clsx";

/** Accessible toggle with a springy thumb. */
export function Switch({ on, onChange, label, className }: { on: boolean; onChange: (v: boolean) => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={clsx("relative h-7 w-12 shrink-0 rounded-full p-[3px] transition-colors duration-300", on ? "bg-lime" : "bg-white/15", className)}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        whileTap={{ width: 26 }}
        className={clsx("block h-[22px] w-[22px] rounded-full shadow", on ? "ml-auto bg-lime-ink" : "bg-white")}
      />
    </button>
  );
}
