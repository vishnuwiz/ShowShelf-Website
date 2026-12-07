"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowDownAZ, Clock, LayoutGrid, List, Search, Star as StarIcon } from "lucide-react";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { Stars } from "../ui/Stars";
import { shelf, statusLabel, type Status } from "@/lib/data";
import { haptic } from "@/lib/haptics";

type Filter = "all" | Status;
type Sort = "recent" | "az" | "rating";
const filters: Filter[] = ["all", "watching", "completed", "plan", "onhold", "dropped"];
const sorts: { id: Sort; label: string; Icon: typeof Clock }[] = [
  { id: "recent", label: "Recent", Icon: Clock },
  { id: "az", label: "A to Z", Icon: ArrowDownAZ },
  { id: "rating", label: "Rating", Icon: StarIcon },
];
const dot: Record<Status, string> = { watching: "bg-lime", completed: "bg-emerald-400", plan: "bg-sky-400", onhold: "bg-amber-400", dropped: "bg-rose-400" };

export function Library() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [q, setQ] = useState("");
  const [ratings, setRatings] = useState<Record<string, number>>(() => Object.fromEntries(shelf.map((s) => [s.poster.id, s.rating])));

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: shelf.length };
    shelf.forEach((s) => (c[s.status] = (c[s.status] ?? 0) + 1));
    return c;
  }, []);

  const items = useMemo(() => {
    const list = shelf.filter((s) => (filter === "all" || s.status === filter) && s.poster.title.toLowerCase().includes(q.trim().toLowerCase()));
    return [...list].sort((a, b) =>
      sort === "az" ? a.poster.title.localeCompare(b.poster.title) : sort === "rating" ? (ratings[b.poster.id] ?? 0) - (ratings[a.poster.id] ?? 0) : b.added - a.added,
    );
  }, [filter, sort, q, ratings]);

  return (
    <section id="library" className="relative py-28 sm:py-40">
      <div className="grid-cols-1 container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead n="03" eyebrow="Library" title="Your collection." accent="Your rules." lead="Five statuses, your own star ratings, search, sort and two views. Organise your shelf exactly the way you think about it." />
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
              {[
                ["Statuses", "Watching, Completed, Plan to watch, On hold, Dropped"],
                ["Ratings", "Five stars, just yours"],
                ["Views", "Grid or list"],
                ["Sort", "Recent, A to Z or Rating"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-3">
                  <dt className="font-display text-xs font-medium uppercase tracking-[0.16em] text-lime">{k}</dt>
                  <dd className="mt-1 text-mute">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[28px] hairline bg-surface p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,.9)] sm:p-6">
            {/* header: search + sort + view */}
            <div className="flex flex-wrap items-center gap-3">
              <label className="relative min-w-0 flex-1 basis-48">
                <span className="sr-only">Search your library</span>
                <Search aria-hidden size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
                <input
                  value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your library" type="search"
                  className="h-11 w-full rounded-full border border-line bg-ink pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-mute focus:border-lime/60"
                />
              </label>
              <div className="flex items-center gap-1 rounded-full border border-line bg-ink p-1" role="group" aria-label="Sort by">
                {sorts.map(({ id, label, Icon }) => (
                  <button key={id} aria-pressed={sort === id} onClick={() => { haptic("select"); setSort(id); }} className={clsx("relative flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors", sort === id ? "text-lime-ink" : "text-mute hover:text-white")}>
                    {sort === id && <motion.span layoutId="sort-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <Icon size={14} className="relative" /><span className="relative hidden sm:inline">{label}</span><span className="sr-only sm:hidden">{label}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-1 rounded-full border border-line bg-ink p-1" role="group" aria-label="View">
                {([["grid", LayoutGrid], ["list", List]] as const).map(([v, Icon]) => (
                  <button key={v} aria-label={`${v} view`} aria-pressed={view === v} onClick={() => { haptic("select"); setView(v); }} className={clsx("relative grid h-9 w-9 place-items-center rounded-full transition-colors", view === v ? "text-lime-ink" : "text-mute hover:text-white")}>
                    {view === v && <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <Icon size={16} className="relative" />
                  </button>
                ))}
              </div>
            </div>

            {/* status chips */}
            <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Status">
              {filters.map((f) => {
                const on = filter === f;
                return (
                  <button key={f} role="tab" aria-selected={on} onClick={() => { haptic("select"); setFilter(f); }} className={clsx("relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors", on ? "text-lime-ink" : "hairline text-white/80 hover:bg-white/5")}>
                    {on && <motion.span layoutId="status-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{f === "all" ? "All" : statusLabel[f]} <span className={clsx("ml-1 text-xs", on ? "opacity-70" : "text-mute")}>{counts[f] ?? 0}</span></span>
                  </button>
                );
              })}
            </div>

            {/* items */}
            <LayoutGroup>
              <motion.ul layout className={clsx("mt-5 min-h-[340px]", view === "grid" ? "grid grid-cols-3 gap-3 sm:gap-4" : "flex flex-col gap-2")}>
                <AnimatePresence mode="popLayout" initial={false}>
                  {items.map(({ poster, status }) => (
                    <motion.li
                      key={poster.id} layout
                      initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 260, damping: 26 }}
                      className={clsx("group", view === "list" && "flex items-center gap-4 rounded-2xl border border-line bg-ink p-2.5 pr-4")}
                    >
                      <motion.div layout="position" whileHover={{ y: -4 }} className={clsx("relative shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10", view === "grid" ? "aspect-[2/3] w-full" : "aspect-[2/3] w-14")}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={poster.src} alt={`${poster.title} poster`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <span className={clsx("absolute inset-x-0 bottom-0 h-1", dot[status])} />
                      </motion.div>
                      <div className={clsx("min-w-0", view === "grid" ? "mt-2" : "flex-1")}>
                        <p className="truncate text-[13px] font-semibold sm:text-sm">{poster.title}</p>
                        <p className="flex items-center gap-1.5 text-xs text-mute"><span className={clsx("h-1.5 w-1.5 rounded-full", dot[status])} />{statusLabel[status]}</p>
                        {view === "list" && <p className="mt-1 text-xs text-mute">Tap a star to rate</p>}
                      </div>
                      {view === "list" && <Stars value={ratings[poster.id] ?? 0} size={18} onChange={(n) => setRatings((r) => ({ ...r, [poster.id]: n }))} />}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
              {items.length === 0 && (
                <p className="py-16 text-center text-mute" role="status">Nothing here. Try another status or search.</p>
              )}
            </LayoutGroup>
          </div>
          <DemoNote className="mt-4">Interactive demo with illustrative data. Switch to list view to rate titles.</DemoNote>
        </Reveal>
      </div>
    </section>
  );
}
