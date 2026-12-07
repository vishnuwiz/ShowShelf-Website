"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Star } from "lucide-react";
import clsx from "clsx";
import { useState, type PointerEvent } from "react";
import type { Poster } from "@/lib/data";

/** Poster with a 3D tilt that follows the pointer. Falls back to a tasteful placeholder if the image fails. */
export function PosterCard({
  poster, className, tilt = true, score = false, rank, priority = false, sizes,
}: { poster: Poster; className?: string; tilt?: boolean; score?: boolean; rank?: number; priority?: boolean; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 220, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 220, damping: 18 });
  const sheen = useTransform(px, [0, 1], ["0%", "100%"]);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!tilt || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };

  return (
    <div className={clsx("group [perspective:900px]", className)} onPointerMove={move} onPointerLeave={leave}>
      <motion.div
        className="relative aspect-[2/3] w-full overflow-hidden rounded-[14px] bg-card shadow-[0_24px_50px_-24px_rgba(0,0,0,.9)] ring-1 ring-white/10 will-change-transform"
        style={{ rotateX: tilt ? rx : 0, rotateY: tilt ? ry : 0, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.04, y: -6 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {failed ? (
          <div className="poster-fallback flex h-full w-full items-end p-3">
            <span className="font-display text-sm font-bold leading-tight text-white/80">{poster.title}</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster.src}
            alt={`${poster.title} poster`}
            width={300}
            height={450}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
        {tilt && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
            style={{ backgroundImage: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,.35) 50%, transparent 70%)", backgroundSize: "250% 100%", backgroundPositionX: sheen }}
          />
        )}
        {score && poster.score && !poster.baked && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
            <Star aria-hidden size={11} className="fill-lime text-lime" /> {poster.score.toFixed(1)}
          </span>
        )}
        {rank !== undefined && (
          <span aria-hidden className="absolute -bottom-3 left-1 font-display text-7xl font-bold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-lime)] drop-shadow-lg">
            {rank}
          </span>
        )}
      </motion.div>
    </div>
  );
}
