"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Code2, Database, Smartphone } from "lucide-react";
import { useRef } from "react";
import { Eyebrow } from "../ui/Bits";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { site } from "@/lib/site";

const statement =
  "ShowShelf is not where you watch. It is where you keep track. A personal shelf for every movie, series and anime you love, with none of the noise of a streaming service.";

function Word({ w, range, p }: { w: string; range: [number, number]; p: MotionValue<number> }) {
  const o = useTransform(p, range, [0.18, 1]);
  return <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">{w}</motion.span>;
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");
  return (
    <section id="about" className="relative py-28 sm:py-40">
      <div className="container-x">
        <Eyebrow n="09">About</Eyebrow>
        <p ref={ref} className="max-w-5xl font-display text-[clamp(1.75rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em]">
          <span className="sr-only">{statement}</span>
          <span aria-hidden>{words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} />)}</span>
        </p>

        <Stagger className="grid-cols-1 mt-20 grid gap-4 md:grid-cols-3">
          {[
            [Smartphone, "A tracker, not a player", "ShowShelf does not stream anything. It remembers what you have watched and tells you what is coming."],
            [Database, "Open data sources", "Titles and posters from TMDB, scores from OMDb and anime from Jikan (MyAnimeList). Each source is named where its data appears."],
            [Code2, "Built in the open", "ShowShelf is a Flutter app and its source is on GitHub, so you can see exactly how it works."],
          ].map(([I, t, d]) => {
            const Icon = I as typeof Code2;
            return (
              <StaggerItem key={t as string}>
                <div className="h-full border-t border-line pt-6">
                  <Icon aria-hidden className="text-lime" size={22} />
                  <h3 className="mt-5 font-display text-xl font-bold">{t as string}</h3>
                  <p className="mt-2 text-mute">{d as string}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <p className="mt-10 text-sm text-mute"><a className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime" href={site.github} target="_blank" rel="noopener noreferrer">View the source on GitHub</a></p>
      </div>
    </section>
  );
}
