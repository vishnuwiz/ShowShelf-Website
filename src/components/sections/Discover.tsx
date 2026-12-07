"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import clsx from "clsx";
import { useRef, useState } from "react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { PosterCard } from "../ui/Poster";
import { animeGenres, discoverRails, discoverTabs, genres, type DiscoverTab } from "@/lib/data";
import { haptic } from "@/lib/haptics";
import { useAnime } from "@/lib/jikan";

const animeTones = [
  "linear-gradient(150deg,#c6ff4d33,#111216 70%)",
  "linear-gradient(150deg,#4d8bff33,#111216 70%)",
  "linear-gradient(150deg,#ff4d8b33,#111216 70%)",
  "linear-gradient(150deg,#ffb84d33,#111216 70%)",
  "linear-gradient(150deg,#4dffd133,#111216 70%)",
  "linear-gradient(150deg,#b04dff33,#111216 70%)",
];

export function Discover() {
  const [tab, setTab] = useState<DiscoverTab>("trending");
  const [genre, setGenre] = useState<string | null>(null);
  const [shuffle, setShuffle] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const anime = useAnime();
  const current = discoverTabs.find((t) => t.id === tab)!;

  const scrollRail = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * Math.min(640, rail.current.clientWidth * 0.8), behavior: "smooth" });
  const pick = (id: DiscoverTab) => { haptic("select"); setTab(id); rail.current?.scrollTo({ left: 0 }); };

  return (
    <section id="discover" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(198,255,77,.08),transparent_65%)]" />
      <div className="container-x">
        <div className="flex flex-col gap-10">
          <SectionHead n="02" eyebrow="Discover" title="Find your next" accent="obsession." lead="Trending this week, popular movies and series, anime discovery and top-rated lists. All in one place, all a swipe apart." />
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Discover lists" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
              {discoverTabs.map((t) => {
                const on = t.id === tab;
                return (
                  <button
                    key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={on} aria-controls="discover-panel" tabIndex={on ? 0 : -1}
                    onClick={() => pick(t.id)}
                    onKeyDown={(e) => {
                      const i = discoverTabs.findIndex((x) => x.id === tab);
                      if (e.key === "ArrowRight") pick(discoverTabs[(i + 1) % discoverTabs.length].id);
                      if (e.key === "ArrowLeft") pick(discoverTabs[(i - 1 + discoverTabs.length) % discoverTabs.length].id);
                    }}
                    className={clsx("relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", on ? "text-lime-ink" : "text-mute hover:text-white")}
                  >
                    {on && <motion.span layoutId="disc-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-mute" aria-live="polite">{current.blurb}</p>
          <div className="hidden gap-2 sm:flex">
            {[{ d: -1 as const, I: ArrowLeft, l: "Scroll left" }, { d: 1 as const, I: ArrowRight, l: "Scroll right" }].map(({ d, I, l }) => (
              <motion.button key={l} aria-label={l} whileTap={{ scale: 0.88 }} whileHover={{ scale: 1.06 }} onClick={() => scrollRail(d)} className="grid h-11 w-11 place-items-center rounded-full hairline bg-white/[0.04] hover:bg-white/10">
                <I size={18} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* rail bleeds off the right edge */}
      <div
        ref={rail}
        id="discover-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-8 pl-[max(20px,calc((100vw-1240px)/2))] pr-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${tab}-${shuffle}`}
            className="flex gap-5"
            initial="hidden" animate="show" exit={{ opacity: 0, x: -30, transition: { duration: 0.18 } }}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          >
            {tab !== "anime" &&
              (shuffle % 2 ? [...discoverRails[tab]].reverse() : discoverRails[tab]).map((p, i) => (
                <motion.div
                  key={p.id}
                  variants={{ hidden: { opacity: 0, y: 40, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 140, damping: 16 } } }}
                  className="w-[200px] shrink-0 snap-start sm:w-[230px]"
                >
                  <PosterCard poster={p} score />
                  <div className="mt-4 flex items-start gap-3">
                    {tab === "trending" && <span aria-hidden className="font-display text-5xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-lime)]">{i + 1}</span>}
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[15px] font-semibold">{p.title}</p>
                      <p className="text-sm text-mute">{[p.score && `★ ${p.score.toFixed(1)}`, p.year].filter(Boolean).join(" · ") || (p.kind === "movie" ? "Movie" : "Series")}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            {tab === "anime" && anime.length > 0 &&
              anime.map((p) => (
                <motion.div
                  key={p.id}
                  variants={{ hidden: { opacity: 0, y: 40, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 140, damping: 16 } } }}
                  className="w-[200px] shrink-0 snap-start sm:w-[230px]"
                >
                  <PosterCard poster={p} score />
                  <div className="mt-4"><p className="line-clamp-2 text-[15px] font-semibold">{p.title}</p><p className="text-sm text-mute">{[p.score && `★ ${p.score.toFixed(1)}`, p.year].filter(Boolean).join(" · ") || "Anime"}</p></div>
                </motion.div>
              ))}
            {tab === "anime" && anime.length === 0 &&
              animeGenres.map((g, i) => (
                <motion.div
                  key={g}
                  variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 16 } } }}
                  className="w-[200px] shrink-0 snap-start sm:w-[230px]"
                >
                  <motion.div whileHover={{ y: -8, scale: 1.03 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="relative aspect-[2/3] overflow-hidden rounded-[14px] hairline p-5" style={{ background: animeTones[i % animeTones.length] }}>
                    <span aria-hidden className="absolute -right-3 -top-6 font-display text-[9rem] font-bold leading-none text-white/[0.05]">{g[0]}</span>
                    <div className="relative flex h-full flex-col justify-end">
                      <p className="font-display text-2xl font-bold">{g}</p>
                      <p className="text-sm text-white/60">Anime</p>
                    </div>
                  </motion.div>
                  <p className="mt-4 text-[15px] font-semibold">Browse {g.toLowerCase()} anime</p>
                  <p className="text-sm text-mute">via Jikan</p>
                </motion.div>
              ))}
            <div className="grid w-[200px] shrink-0 snap-start place-items-center sm:w-[230px]">
              <div className="text-center">
                <Compass aria-hidden className="mx-auto mb-3 text-lime" />
                <p className="font-display text-lg font-bold">And more in the app</p>
                <p className="mt-1 text-sm text-mute">Live lists, updated by TMDB and Jikan.</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="container-x">
        <div className="flex flex-wrap items-center gap-3">
          <p className="mr-2 text-sm font-medium text-mute">Explore by genre</p>
          {(tab === "anime" ? animeGenres : genres).map((g) => {
            const on = genre === g;
            return (
              <motion.button
                key={g} aria-pressed={on} whileTap={{ scale: 0.9 }}
                onClick={() => { haptic("select"); setGenre(on ? null : g); setShuffle((s) => s + 1); }}
                className={clsx("rounded-full px-4 py-2 text-sm font-medium transition-colors", on ? "bg-white text-lime-ink" : "hairline bg-white/[0.04] text-white/80 hover:bg-white/10")}
              >
                {g}
              </motion.button>
            );
          })}
        </div>
        <DemoNote className="mt-4">In the app, genre chips open Search. Here they reshuffle the rail to show the interaction. Titles and scores are the app's own TMDB data.</DemoNote>
      </div>
    </section>
  );
}
