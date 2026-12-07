"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, PlayCircle } from "lucide-react";
import clsx from "clsx";
import { useRef, useState } from "react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { Ring } from "../ui/Ring";
import { haptic } from "@/lib/haptics";
import { asset } from "@/lib/site";

const TOTAL = 16;
const SEASON = 8;
const names = ["Episode 1","Episode 2","Episode 3","Episode 4","Halls of Stone","Episode 6","Episode 7","Episode 8"];

/** Demo: S2 of a series with 8 episodes. Series progress is out of 16. */
export function Progress() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const [done, setDone] = useState<boolean[]>(() => Array.from({ length: SEASON }, (_, i) => i < 4));
  const [flash, setFlash] = useState<"idle" | "ok">("idle");
  const [complete, setComplete] = useState(false);

  const watchedInSeason = done.filter(Boolean).length;
  const watched = SEASON + watchedInSeason; // Season 1 is complete in this demo
  const next = done.findIndex((d) => !d);
  const seasonDone = next === -1;

  const toggle = (i: number) => {
    haptic("select");
    setDone((d) => {
      const n = d.map((v, j) => (j === i ? !v : v));
      if (n.every(Boolean) && !d.every(Boolean)) { setComplete(true); haptic("success"); setTimeout(() => setComplete(false), 2600); }
      return n;
    });
  };
  const mark = () => {
    if (seasonDone || flash === "ok") return;
    haptic("success");
    setFlash("ok");
    setTimeout(() => { toggle(next); setFlash("idle"); }, 700);
  };
  const markSeason = () => { haptic("success"); setDone(Array(SEASON).fill(true)); setComplete(true); setTimeout(() => setComplete(false), 2600); };
  const reset = () => { haptic("select"); setDone(Array.from({ length: SEASON }, (_, i) => i < 4)); };

  return (
    <section ref={ref} id="progress" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 h-[500px] bg-[radial-gradient(60%_50%_at_50%_50%,rgba(198,255,77,.07),transparent)]" />
      <div className="container-x">
        <SectionHead n="04" eyebrow="Watch progress" title="Pick up exactly" accent="where you left off." align="center" lead="Your most recent series is always front and centre, one tap from the next episode. Finish a season and ShowShelf celebrates with you." />

        <div className="grid-cols-1 mt-20 grid items-center gap-14 lg:grid-cols-2">
          {/* continue-watching card, recreated from the app's Home screen */}
          <motion.div style={{ y: phoneY }} className="relative mx-auto w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[32px] hairline bg-surface shadow-[0_50px_100px_-40px_rgba(0,0,0,.95)]">
              <div className="relative h-[340px] overflow-hidden sm:h-[400px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/posters/rings.webp")} alt="" className="h-full w-full scale-110 object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-black/10" />
                <div className="absolute right-5 top-5"><Ring value={watched / TOTAL} size={68} stroke={6} label={`Series progress ${Math.round((watched / TOTAL) * 100)} percent`}><span className="text-sm font-semibold tabular-nums">{Math.round((watched / TOTAL) * 100)}%</span></Ring></div>
                <div className="absolute inset-x-6 bottom-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p key={seasonDone ? "d" : next} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="text-sm text-white/70">
                      {seasonDone ? "Season 2 complete" : `Season 2 · Episode ${next + 1} · 62 min`}
                    </motion.p>
                  </AnimatePresence>
                  <h3 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">The Lord of the Rings: The Rings of Power</h3>
                  <p className="text-white/70">{seasonDone ? "All caught up" : names[next]}</p>
                </div>
              </div>
              <div className="p-6 pt-3">
                <motion.button
                  onClick={mark} disabled={seasonDone} whileTap={{ scale: 0.97 }}
                  className={clsx("relative flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors", seasonDone ? "bg-white/10 text-white/50" : "bg-lime text-lime-ink")}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={flash === "ok" ? "ok" : seasonDone ? "done" : "idle"} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.18 }} className="flex items-center gap-2">
                      <motion.span animate={flash === "ok" ? { scale: [0.4, 1.3, 1] } : {}} transition={{ duration: 0.4 }}><Check size={20} strokeWidth={3} /></motion.span>
                      {flash === "ok" ? "Watched" : seasonDone ? "Season complete" : "Mark as watched"}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>

                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-xs text-mute"><span>Series progress</span><span className="tabular-nums">{watched} of {TOTAL} episodes</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full bg-lime" animate={{ width: `${(watched / TOTAL) * 100}%` }} transition={{ type: "spring", stiffness: 90, damping: 18 }} />
                  </div>
                </div>
              </div>

              {/* season complete pill with an expanding ring */}
              <AnimatePresence>
                {complete && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/60 backdrop-blur-[2px]" role="status">
                    <div className="relative grid place-items-center">
                      {[0, 0.15].map((d) => <motion.span key={d} className="absolute h-24 w-24 rounded-full border-2 border-lime" initial={{ scale: 0.4, opacity: 0.9 }} animate={{ scale: 3.2, opacity: 0 }} transition={{ duration: 1.2, delay: d, ease: "easeOut" }} />)}
                      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }} className="relative flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-display font-bold text-lime-ink"><Check size={20} strokeWidth={3} /> Season 2 complete</motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <DemoNote className="mt-4 text-center">Recreated from the app's Home and title screens, with illustrative data.</DemoNote>
          </motion.div>

          {/* episode list */}
          <Reveal delay={0.1}>
            <div className="rounded-[28px] hairline bg-surface/60 p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">Season 2</p>
                  <p className="text-sm text-mute">Tick episodes one by one or finish the season in a tap.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={reset} className="rounded-full px-4 py-2 text-sm font-medium text-mute hover:text-white">Reset</button>
                  <button onClick={markSeason} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition-colors hover:bg-lime hover:text-lime-ink">Mark season watched</button>
                </div>
              </div>
              <ul className="space-y-2">
                {done.map((d, i) => (
                  <li key={i}>
                    <motion.button
                      onClick={() => toggle(i)} whileTap={{ scale: 0.985 }} aria-pressed={d} aria-label={`Episode ${i + 1}, ${names[i]}, ${d ? "watched" : "not watched"}`}
                      className={clsx("flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-colors", d ? "border-transparent bg-white/[0.03]" : "border-line bg-ink hover:border-white/20", i === next && "ring-1 ring-lime/50")}
                    >
                      <span className="w-6 font-display text-sm font-medium text-mute">{i + 1}</span>
                      <span className="min-w-0 flex-1"><span className={clsx("block truncate text-[15px] font-medium transition-colors", d && "text-mute")}>{names[i]}</span><span className="text-xs text-mute">62 min</span></span>
                      {i === next && <span className="hidden items-center gap-1 text-xs font-semibold text-lime sm:flex"><PlayCircle size={14} /> Up next</span>}
                      <motion.span animate={{ backgroundColor: d ? "#c6ff4d" : "rgba(255,255,255,0)", borderColor: d ? "#c6ff4d" : "rgba(255,255,255,.25)" }} className="grid h-7 w-7 shrink-0 place-items-center rounded-full border text-lime-ink">
                        <AnimatePresence>{d && <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}><Check size={15} strokeWidth={3.5} /></motion.span>}</AnimatePresence>
                      </motion.span>
                    </motion.button>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-line bg-ink p-4">
                <p className="font-display text-sm font-bold">Up next</p>
                <p className="mt-1 text-sm text-mute">Episode dates come from TMDB. When nothing is announced for your shelf, the app says so: "No new episodes announced for series on your shelf."</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
