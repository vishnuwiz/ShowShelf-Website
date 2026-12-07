"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/site";

const RATIO = 1298 / 600; // app screenshots

/**
 * Device frame. Pass `shot` for a real app screenshot, or children for a recreated screen.
 * Recreated screens are laid out at 300px wide and scaled to fit.
 */
export function Phone({
  shot, alt = "", width = 260, children, className, style, priority,
}: { shot?: string; alt?: string; width?: number; children?: ReactNode; className?: string; style?: CSSProperties; priority?: boolean }) {
  const pad = Math.max(5, Math.round(width * 0.034));
  const inner = width - pad * 2;
  const radius = Math.round(width * 0.165);
  return (
    <div
      className={clsx("relative shrink-0 bg-[#0b0c0f] shadow-[0_60px_90px_-30px_rgba(0,0,0,.85)]", className)}
      style={{
        width, height: width * RATIO, padding: pad, borderRadius: radius + pad * 0.4,
        boxShadow: "0 0 0 1px rgba(255,255,255,.14), inset 0 0 0 2px rgba(255,255,255,.05), 0 60px 90px -30px rgba(0,0,0,.85)",
        background: "linear-gradient(150deg,#2b2e36,#0e0f13 55%)",
        ...style,
      }}
    >
      <div className="relative h-full w-full overflow-hidden bg-ink" style={{ borderRadius: radius }}>
        {shot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(shot)} alt={alt} width={600} height={1298} loading={priority ? "eager" : "lazy"} decoding="async" draggable={false} className="h-full w-full object-cover" />
        ) : (
          <div role="img" aria-label={alt} className="origin-top-left" style={{ width: 300, height: 649, transform: `scale(${inner / 300})` }}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

/** Measures the container and returns a scale so a fixed-size design always fits its width. */
export function useFitScale(designWidth: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / designWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [designWidth]);
  return { ref, scale };
}

/** A fixed-size composition that scales to its container width. */
export function Stage({
  designWidth, designHeight, children, className,
}: { designWidth: number; designHeight: number; children: ReactNode; className?: string }) {
  const { ref, scale } = useFitScale(designWidth);
  return (
    <div ref={ref} className={clsx("relative w-full", className)} style={{ height: (scale ?? 1) * designHeight }}>
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-500"
        style={{ width: designWidth, height: designHeight, transform: `scale(${scale ?? 1})`, opacity: scale === null ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  );
}
