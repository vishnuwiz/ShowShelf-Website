"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Github } from "../ui/GithubIcon";
import { useRef } from "react";
import { Phone } from "../ui/Phone";
import { Mark, Wordmark } from "../ui/Logo";
import { Button } from "../ui/Button";
import { PosterCard } from "../ui/Poster";
import { Reveal, SplitHeading } from "../ui/Reveal";
import { StoreButton } from "../ui/StoreButton";
import { posters } from "@/lib/data";
import { site } from "@/lib/site";

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [160, 0]);
  const markY = useTransform(scrollYProgress, [0, 1], [-120, 80]);
  const markR = useTransform(scrollYProgress, [0, 1], [-12, 6]);
  const pY1 = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const pY2 = useTransform(scrollYProgress, [0, 1], [140, -20]);

  return (
    <section ref={ref} id="download" className="relative isolate overflow-hidden pt-28 sm:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(198,255,77,.22),transparent_70%)]" />
      <motion.div aria-hidden style={{ y: markY, rotate: markR }} className="pointer-events-none absolute -left-[10%] top-[8%] -z-10 w-[min(60vw,640px)] opacity-[0.05] grayscale"><Mark size={640} className="w-full" /></motion.div>

      <div className="container-x relative text-center">
        <Reveal><Mark size={44} glow className="mx-auto mb-8" /></Reveal>
        <SplitHeading as="h2" text="Your next favourite story" accent="is waiting." className="h-xl mx-auto max-w-4xl" />
        <Reveal delay={0.3}><p className="mx-auto mt-6 max-w-lg text-lg text-mute">Bring your entertainment collection together with ShowShelf.</p></Reveal>
        <Reveal delay={0.4}>
          <div className="mt-10"><Button href={site.webApp} size="lg" arrow>Open the web app</Button></div>
          <p className="mt-3 text-sm text-mute">Free in your browser. Sign in and your shelf is the same as on your phone.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <StoreButton store="play" href={site.stores.googlePlay} />
            <StoreButton store="apple" href={site.stores.appStore} />
          </div>
          <div className="mt-4"><Button href={site.github} external variant="ghost" size="sm"><Github size={16} /> View on GitHub</Button></div>
        </Reveal>
      </div>

      <div className="container-x relative mt-16 flex justify-center">
        <motion.div aria-hidden style={{ y: pY1 }} className="absolute left-[4%] top-[18%] hidden w-[130px] -rotate-6 opacity-80 md:block"><PosterCard poster={posters.spiderman} tilt={false} /></motion.div>
        <motion.div aria-hidden style={{ y: pY2 }} className="absolute right-[4%] top-[30%] hidden w-[120px] rotate-6 opacity-80 md:block"><PosterCard poster={posters.rings} tilt={false} /></motion.div>
        <motion.div style={{ y: phoneY }} className="relative -mb-[180px] sm:-mb-[240px]">
          <div className="float-y"><Phone shot="/screens/discover.webp" alt="ShowShelf Discover screen" width={320} /></div>
        </motion.div>
      </div>
      <div aria-hidden className="relative z-10 h-[180px] bg-gradient-to-t from-ink via-ink/90 to-transparent sm:h-[240px]" style={{ marginTop: -180 }} />
      <div className="sr-only"><Wordmark /></div>
    </section>
  );
}
