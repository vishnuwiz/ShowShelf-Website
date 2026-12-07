"use client";

import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { Stars } from "../ui/Stars";
import { Ring } from "../ui/Ring";
import { CountUp } from "../ui/CountUp";

type Src = "shelf" | "tmdb" | "mal";
const sources: { id: Src; label: string; note: string; sample: string }[] = [
  { id: "shelf", label: "ShowShelf", note: "Written by ShowShelf members.", sample: "Reviews from people on ShowShelf appear here, with their rating and the date." },
  { id: "tmdb", label: "TMDB", note: "Reviews are written by TMDB users and are not endorsed by ShowShelf.", sample: "Reviews from TMDB users appear here, with their score out of 10." },
  { id: "mal", label: "MyAnimeList", note: "Reviews come from MyAnimeList through Jikan. Reviews marked as spoilers are left out.", sample: "For anime, reviews from MyAnimeList appear here." },
];

const scores = [
  { k: "IMDb", v: 8.1, d: 1, of: "/10", f: 0.81 },
  { k: "Rotten Tomatoes", v: 87, d: 0, of: "%", f: 0.87 },
  { k: "Metacritic", v: 74, d: 0, of: "/100", f: 0.74 },
];

export function Reviews() {
  const [src, setSrc] = useState<Src>("tmdb");
  const [mine, setMine] = useState(4);
  const cur = sources.find((s) => s.id === src)!;
  return (
    <section id="reviews" className="relative overflow-hidden py-28 sm:py-40">
      <div className="container-x">
        <SectionHead n="07" eyebrow="Ratings & reviews" title="More than just" accent="a watchlist." lead="Rate what you watch in five stars. See IMDb, Rotten Tomatoes and Metacritic scores side by side, then read what ShowShelf members, TMDB users and MyAnimeList reviewers think." />

        <div className="grid-cols-1 mt-16 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] hairline bg-surface p-7 sm:p-9">
              <div>
                <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-lime">Your rating</p>
                <p className="mt-2 text-mute">Private to you. Tap a star, or use the arrow keys.</p>
              </div>
              <div className="my-10 flex flex-col items-center gap-5">
                <Stars value={mine} onChange={setMine} size={44} />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p key={mine} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="font-display text-5xl font-bold tabular-nums">{mine ? `${mine}/5` : "Not rated"}</motion.p>
                </AnimatePresence>
              </div>
              <p className="text-sm text-mute">Your ratings sort your library and sync with your account.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-[28px] hairline bg-surface p-7 sm:p-9">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-lime">Scores</p>
                <p className="text-xs text-mute">Source: OMDb</p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
                {scores.map((s) => (
                  <div key={s.k} className="flex flex-col items-center rounded-2xl border border-line bg-ink p-3 text-center sm:p-5">
                    <Ring value={s.f} size={76} stroke={6}><span className="text-lg font-bold tabular-nums"><CountUp to={s.v} decimals={s.d} /></span></Ring>
                    <p className="mt-3 text-[13px] font-semibold leading-tight">{s.k}</p>
                    <p className="text-xs text-mute">{s.of === "%" ? "percent" : `out of ${s.of.slice(1)}`}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-mute">Illustrative values. In the app, scores for each title are fetched from OMDb. IMDb, Rotten Tomatoes and Metacritic are trademarks of their owners.</p>

              <div className="mt-8">
                <div role="tablist" aria-label="Review source" className="flex flex-wrap gap-2">
                  {sources.map((s) => (
                    <button key={s.id} role="tab" aria-selected={src === s.id} onClick={() => setSrc(s.id)} className={clsx("relative rounded-full px-4 py-2 text-sm font-semibold transition-colors", src === s.id ? "text-lime-ink" : "hairline text-white/80 hover:bg-white/5")}>
                      {src === s.id && <motion.span layoutId="rev-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                      <span className="relative">{s.label}</span>
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={src} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="mt-4 rounded-2xl border border-dashed border-white/15 p-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mute"><ExternalLink size={12} /> Source: {cur.label}</p>
                    <p className="mt-2">{cur.sample}</p>
                    <p className="mt-3 text-sm text-mute">{cur.note}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
        <DemoNote className="mt-5">No real reviews are shown on this page. Each source is labelled the same way it is in the app.</DemoNote>
      </div>
    </section>
  );
}
