"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useState } from "react";
import { haptic } from "@/lib/haptics";

/** Five-star personal rating. Hover previews, click commits, keyboard friendly (arrow keys). */
export function Stars({ value, onChange, size = 28, readOnly }: { value: number; onChange?: (n: number) => void; size?: number; readOnly?: boolean }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div
      role={readOnly ? "img" : "radiogroup"}
      aria-label={`Your rating: ${value} out of 5`}
      className="inline-flex gap-1"
      onPointerLeave={() => setHover(0)}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const on = n <= shown;
        const star = (
          <motion.span
            key={n}
            animate={{ scale: on ? 1 : 0.9 }}
            whileTap={{ scale: 1.35, rotate: -12 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
            className="block"
          >
            <Star size={size} aria-hidden className={on ? "fill-lime text-lime" : "text-white/25"} />
          </motion.span>
        );
        if (readOnly) return <span key={n}>{star}</span>;
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onPointerEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => { haptic("select"); onChange?.(value === n ? 0 : n); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") onChange?.(Math.min(5, value + 1));
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") onChange?.(Math.max(0, value - 1));
            }}
            className="rounded-md p-0.5"
          >
            {star}
          </button>
        );
      })}
    </div>
  );
}
