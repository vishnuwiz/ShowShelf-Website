"use client";

import { PosterCard } from "./Poster";
import { useAnime } from "@/lib/jikan";
import type { Poster } from "@/lib/data";

export type FanItem = { p: Poster; x: string; y: string; r: number; w: string; z: number };

/** Overlapping poster fan that spreads on panel hover (parent needs the `group/p` class). */
export function FanPosters({ fans }: { fans: FanItem[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[70px] h-[300px]">
      {fans.map((f, i) => (
        <div key={f.p.id} className="absolute" style={{ left: f.x, top: f.y, width: f.w, zIndex: f.z, ["--r" as string]: `${f.r}deg` }}>
          <div className="[transform:rotate(var(--r))] transition-transform duration-700 ease-[var(--ease-spring)] group-hover/p:[transform:translateY(-14px)_rotate(calc(var(--r)*1.5))]" style={{ transitionDelay: `${i * 40}ms` }}>
            <PosterCard poster={f.p} tilt={false} />
          </div>
        </div>
      ))}
    </div>
  );
}

const slots = [
  { x: "6%", y: "26px", r: -9, w: "34%", z: 1 },
  { x: "32%", y: "0px", r: 0, w: "37%", z: 3 },
  { x: "60%", y: "34px", r: 9, w: "32%", z: 2 },
];

/** Live anime posters from Jikan, laid out like the Movies and Series fans. Shows `fallback` until they load. */
export function AnimeFan({ fallback }: { fallback: React.ReactNode }) {
  const anime = useAnime();
  if (anime.length < 3) return <>{fallback}</>;
  return <FanPosters fans={anime.slice(0, 3).map((p, i) => ({ p, ...slots[i] }))} />;
}
