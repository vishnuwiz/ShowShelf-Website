"use client";

import { AnimatePresence, motion } from "motion/react";
import { Bell, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { Switch } from "../ui/Switch";
import { posters, type Poster } from "@/lib/data";
import { haptic } from "@/lib/haptics";

type Release = { id: string; poster: Poster; label: string; sub: string; onShelf: boolean };

const pool: Omit<Release, "id">[] = [
  { poster: posters.rings, label: "New episode", sub: "Season 2", onShelf: true },
  { poster: posters.ozark, label: "New episode", sub: "Season 4", onShelf: true },
  { poster: posters.clayface, label: "Movie release", sub: "In cinemas", onShelf: true },
  { poster: posters.hunger, label: "Movie release", sub: "In cinemas", onShelf: false },
  { poster: posters.gilmore, label: "New episode", sub: "Season 7", onShelf: false },
  { poster: posters.families, label: "Movie release", sub: "Premiere", onShelf: false },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Deterministic illustrative schedule: every title lands on a few days a month. */
function releasesFor(y: number, m: number, d: number): Release[] {
  const seed = (y * 12 + m) * 31 + d;
  const wd = new Date(Date.UTC(y, m, d)).getUTCDay();
  if (seed % 7 === 3 || wd === 0 || wd === 6) return [];
  const a = pool[seed % pool.length];
  const out = [{ ...a, id: `${y}-${m}-${d}-a` }];
  if (seed % 3 === 0) out.push({ ...pool[(seed + 2) % pool.length], id: `${y}-${m}-${d}-b` });
  return out;
}

export function Calendar() {
  const [cursor, setCursor] = useState({ y: 2026, m: 11 });
  const [sel, setSel] = useState(7);
  const [scope, setScope] = useState<"all" | "shelf">("all");
  const [on, setOn] = useState<Record<string, boolean>>({});
  const [dir, setDir] = useState(1);

  const grid = useMemo(() => {
    const first = new Date(Date.UTC(cursor.y, cursor.m, 1)).getUTCDay();
    const offset = (first + 6) % 7; // Monday start, like the app
    const days = new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate();
    return { offset, days };
  }, [cursor]);

  const visible = (d: number) => releasesFor(cursor.y, cursor.m, d).filter((r) => scope === "all" || r.onShelf);
  const list = visible(sel);
  const step = (n: number) => {
    haptic("select");
    setDir(n);
    setCursor(({ y, m }) => { const t = m + n; return { y: y + Math.floor(t / 12), m: ((t % 12) + 12) % 12 }; });
    setSel(1);
  };

  return (
    <section id="calendar" className="relative overflow-hidden py-28 sm:py-40">
      <div className="container-x">
        <div className="grid-cols-1 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <SectionHead n="05" eyebrow="Release calendar" title="Never miss" accent="what's next." lead="One month view for every premiere and new episode. Switch between all releases and just your shelf, and switch on a reminder for the ones you care about." />
          <Reveal delay={0.1}>
            <div role="group" aria-label="Show" className="relative inline-flex rounded-full border border-line bg-surface p-1">
              {(["all", "shelf"] as const).map((s) => (
                <button key={s} aria-pressed={scope === s} onClick={() => { haptic("select"); setScope(s); }} className={clsx("relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors", scope === s ? "text-lime-ink" : "text-mute hover:text-white")}>
                  {scope === s && <motion.span layoutId="scope-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative">{s === "all" ? "All releases" : "My shelf"}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="grid-cols-1 mt-14 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-[28px] hairline bg-surface p-5 sm:p-8">
              {/* film-strip header, like the app */}
              <div aria-hidden className="mb-6 h-6 rounded-lg border border-line bg-[radial-gradient(circle,rgba(255,255,255,.14)_2.5px,transparent_3px)] bg-[length:18px_12px]" />
              <div className="mb-6 flex items-center justify-between">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.h3 key={`${cursor.y}-${cursor.m}`} initial={{ opacity: 0, y: 12 * dir }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 * dir }} transition={{ duration: 0.2 }} className="font-display text-2xl font-bold" aria-live="polite">
                    {MONTHS[cursor.m]} {cursor.y}
                  </motion.h3>
                </AnimatePresence>
                <div className="flex gap-2">
                  {[{ n: -1, I: ChevronLeft, l: "Previous month" }, { n: 1, I: ChevronRight, l: "Next month" }].map(({ n, I, l }) => (
                    <motion.button key={l} aria-label={l} whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }} onClick={() => step(n)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink hover:border-white/25"><I size={18} /></motion.button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-7 text-center text-xs font-medium text-mute">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} className="py-2">{d}</span>)}</div>
              <div role="grid" aria-label={`${MONTHS[cursor.m]} ${cursor.y}`} className="grid grid-cols-7 gap-y-1">
                {Array.from({ length: grid.offset }).map((_, i) => <span key={`e${i}`} />)}
                {Array.from({ length: grid.days }, (_, i) => i + 1).map((d) => {
                  const has = visible(d).length > 0;
                  const active = d === sel;
                  const today = cursor.y === 2026 && cursor.m === 11 && d === 7;
                  return (
                    <button key={d} onClick={() => { haptic("select"); setSel(d); }} aria-label={`${d} ${MONTHS[cursor.m]}${has ? `, ${visible(d).length} release${visible(d).length > 1 ? "s" : ""}` : ""}`} aria-pressed={active} className="group relative mx-auto grid aspect-square w-full max-w-14 place-items-center rounded-full text-[15px] font-medium">
                      {active && <motion.span layoutId="day-pill" className="absolute inset-1 rounded-full bg-lime" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}
                      {!active && today && <span className="absolute inset-1 rounded-full ring-1 ring-lime" />}
                      <span className={clsx("relative transition-colors", active ? "text-lime-ink" : "group-hover:text-lime")}>{d}</span>
                      {has && <motion.span key={`${scope}${cursor.m}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: (d % 7) * 0.03, type: "spring", stiffness: 500, damping: 18 }} className={clsx("absolute bottom-1.5 h-1.5 w-1.5 rounded-full", active ? "bg-lime-ink" : "bg-lime")} />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[28px] hairline bg-surface/60 p-5 sm:p-7">
              <p className="font-display text-lg font-bold">{sel === 7 && cursor.m === 11 && cursor.y === 2026 ? "Today" : `${sel} ${MONTHS[cursor.m]}`}</p>
              <ul className="mt-5 space-y-3" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  {list.map((r) => (
                    <motion.li key={r.id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="flex items-center gap-4 rounded-2xl border border-line bg-ink p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.poster.src} alt="" loading="lazy" className="h-[72px] w-12 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{r.poster.title}</p>
                        <p className="text-sm text-mute">{r.label} · {r.sub}</p>
                      </div>
                      <Switch on={!!on[r.id]} onChange={(v) => { haptic(v ? "success" : "select"); setOn((o) => ({ ...o, [r.id]: v })); }} label={`Remind me: ${r.poster.title}`} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {list.length === 0 && <p className="mt-8 flex items-center gap-2 text-mute"><Bell size={16} /> Nothing released this day.</p>}
              <p className="mt-6 text-sm text-mute">Dates come from TMDB for titles on your shelf. Switch the toggle to get a reminder.</p>
            </div>
          </div>
        </Reveal>
        <DemoNote className="mt-5">Interactive demo with illustrative release dates. Real dates come from TMDB.</DemoNote>
      </div>
    </section>
  );
}
