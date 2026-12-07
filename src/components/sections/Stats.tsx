"use client";

import { motion } from "motion/react";
import { Clapperboard, Clock, Layers, Tv } from "lucide-react";
import { SectionHead, DemoNote } from "../ui/Bits";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { spotlight } from "@/lib/spotlight";

const tiles = [
  { n: 6, l: "Movies watched", I: Clapperboard },
  { n: 7, l: "Series completed", I: Tv },
  { n: 501, l: "Episodes watched", I: Layers },
  { n: 499, l: "Watch time", I: Clock, s: " h" },
];
const genres = [["Crime", 29], ["Action & Adventure", 14], ["Science Fiction", 14], ["Action", 14], ["Adventure", 14]] as const;
const actors = [["SP", "Sai Pallavi", 2, "#2f5f73"], ["TH", "Tom Holland", 2, "#4b3278"], ["EP", "Evan Peters", 1, "#6b3045"], ["OA", "Owain Arthur", 1, "#6b6030"]] as const;

export function Stats() {
  return (
    <section id="stats" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHead n="06" eyebrow="Statistics" title="Your watching habits," accent="beautifully told." lead="Everything is worked out from your own shelf: what you watched, how long it took, the genres you keep returning to and the actors you see most." />

        <Stagger className="grid-cols-1 mt-16 grid gap-4 md:grid-cols-4" stagger={0.08}>
          {tiles.map(({ n, l, I, s }, i) => (
            <StaggerItem key={l} className={i === 3 ? "md:col-span-1" : ""}>
              <div onPointerMove={spotlight} className="spot h-full rounded-[24px] hairline bg-surface p-6">
                <I aria-hidden size={20} className="text-lime" />
                <p className="mt-8 font-display text-6xl font-bold tracking-tight sm:text-7xl"><CountUp to={n} suffix={s} /></p>
                <p className="mt-2 text-mute">{l}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="grid-cols-1 mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[24px] hairline bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold">Favourite genres</h3>
            <ul className="mt-6 space-y-5">
              {genres.map(([g, v], i) => (
                <li key={g}>
                  <div className="mb-2 flex justify-between text-sm"><span>{g}</span><span className="tabular-nums text-mute"><CountUp to={v} suffix="%" duration={1.2} /></span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${g}: ${v} percent`}>
                    <motion.div className="h-full rounded-full bg-lime" initial={{ width: 0 }} whileInView={{ width: `${(v / 29) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] hairline bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold">Most-watched actors</h3>
            <ul className="mt-6 grid grid-cols-2 gap-5">
              {actors.map(([ini, name, t, c], i) => (
                <motion.li key={ini} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.1 }} whileHover={{ y: -4 }} className="text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full font-display text-2xl font-bold" style={{ background: c }}>{ini}</span>
                  <p className="mt-3 text-sm font-semibold">{name}</p>
                  <p className="text-xs text-mute">{t} {t > 1 ? "titles" : "title"}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        <DemoNote className="mt-5">A sample profile with illustrative numbers. Your own stats are calculated from your shelf.</DemoNote>
      </div>
    </section>
  );
}
