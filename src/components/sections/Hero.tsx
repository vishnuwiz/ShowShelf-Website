"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { Phone, Stage } from "../ui/Phone";
import { PosterCard } from "../ui/Poster";
import { SplitHeading, Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { site } from "@/lib/site";
import { DetailsScreen } from "../screens/DetailsScreen";
import { posters } from "@/lib/data";
import { ChevronDown } from "lucide-react";

type Layer = { x: number; y: number; w: number; rot: number; z: number; depth: number; lift: number; delay: number };

/** One device in the composition: entrance spring, scroll parallax and pointer parallax on separate transform layers. */
function Layer({ l, children, scroll, mx, my }: { l: Layer; children: ReactNode; scroll: ReturnType<typeof useScroll>["scrollYProgress"]; mx: ReturnType<typeof useMotionValue<number>>; my: ReturnType<typeof useMotionValue<number>> }) {
  const sy = useTransform(scroll, [0, 1], [0, l.lift]);
  const x = useTransform(mx, (v) => v * l.depth);
  const y = useTransform(my, (v) => v * l.depth * 0.6);
  return (
    <motion.div className="absolute" style={{ left: l.x, top: l.y, zIndex: l.z, x, y }}>
      <motion.div style={{ y: sy }}>
        <motion.div
          initial={{ opacity: 0, y: 120, rotate: l.rot * 2.2, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotate: l.rot, scale: 1 }}
          transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.45 + l.delay }}
        >
          <div className="float-y" style={{ animationDelay: `${-l.delay * 6}s` }}>{children}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 16 });
  const my = useSpring(rawY, { stiffness: 60, damping: 16 });
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
    rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
  };

  const desktop: Layer[] = [
    { x: 10, y: 150, w: 250, rot: -8, z: 1, depth: -14, lift: 60, delay: 0.1 },
    { x: 215, y: 300, w: 250, rot: -4, z: 4, depth: 26, lift: -40, delay: 0.3 },
    { x: 345, y: 0, w: 310, rot: 0, z: 3, depth: 8, lift: -20, delay: 0 },
    { x: 740, y: 150, w: 250, rot: 8, z: 1, depth: -14, lift: 60, delay: 0.2 },
  ];
  const mobile: Layer[] = [
    { x: -30, y: 90, w: 210, rot: -9, z: 1, depth: -8, lift: 40, delay: 0.1 },
    { x: 130, y: 0, w: 280, rot: 0, z: 3, depth: 6, lift: -10, delay: 0 },
    { x: 330, y: 90, w: 210, rot: 9, z: 1, depth: -8, lift: 40, delay: 0.2 },
  ];

  return (
    <section ref={ref} id="top" onPointerMove={onMove} className="relative isolate overflow-hidden pt-32 sm:pt-40">
      {/* lighting: one soft key light, one cool rim, and a film-grain vignette */}
      <motion.div aria-hidden style={{ y: bgY }} className="pointer-events-none absolute inset-0 -z-10">
        <motion.div style={{ scale: glowScale }} className="absolute left-1/2 top-[8%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(198,255,77,.20),transparent_62%)]" />
        <div className="absolute -left-[10%] top-[38%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(80,120,255,.10),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      {/* floating poster artwork, far plane */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        {[
          { p: posters.ozark, l: "4%", t: "20%", w: 110, r: -10, d: 0 },
          { p: posters.dahmer, l: "88%", t: "14%", w: 96, r: 9, d: 2 },
          { p: posters.gilmore, l: "92%", t: "58%", w: 120, r: -6, d: 4 },
          { p: posters.spiderman, l: "1%", t: "62%", w: 104, r: 7, d: 3 },
        ].map((o, i) => (
          <div key={i} className="drift absolute opacity-60 blur-[2px]" style={{ left: o.l, top: o.t, width: o.w, animationDelay: `${-o.d}s` }}>
            <PosterCard poster={o.p} tilt={false} className="" />
          </div>
        ))}
      </div>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="container-x relative z-10 text-center">
        <Reveal>
          <p className="mx-auto mb-7 inline-flex items-center gap-2.5 rounded-full hairline bg-white/[0.04] px-4 py-2 text-[13px] text-mute">
            <span className="relative grid h-2 w-2 place-items-center"><span className="absolute h-2 w-2 rounded-full bg-lime" /><span className="absolute h-2 w-2 rounded-full bg-lime [animation:pulse-ring_2s_ease-out_infinite]" /></span>
            Movies · Series · Anime
          </p>
        </Reveal>
        <SplitHeading as="h1" text="Every story." accent={"\nOne shelf."} delay={0.15} className="font-display text-[clamp(3rem,10.5vw,9rem)] font-bold leading-[0.92] tracking-[-0.045em]" />
        <Reveal delay={0.55}>
          <p className="mx-auto mt-7 max-w-xl text-lg text-mute text-pretty sm:text-xl">
            Your movies, series and anime. Discover, collect and keep track of every story you love.
          </p>
        </Reveal>
        <Reveal delay={0.7}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={site.webApp} size="lg" arrow>Open Web App</Button>
            <Button href="#download" size="lg" variant="ghost">Get the app</Button>
            <Button href="#features" size="lg" variant="ghost">Explore Features</Button>
          </div>
        </Reveal>
      </motion.div>

      {/* device composition */}
      <div className="container-x relative z-0 mt-12 sm:mt-16">
        <div className="hidden md:block">
          <Stage designWidth={1000} designHeight={800}>
            {desktop.map((l, i) => (
              <Layer key={i} l={l} scroll={scrollYProgress} mx={mx} my={my}>
                {i === 0 && <Phone shot="/screens/library.webp" alt="ShowShelf Library with status filters and a poster grid" width={l.w} />}
                {i === 1 && <Phone alt="Title page with watch status, rating and episodes" width={l.w}><DetailsScreen /></Phone>}
                {i === 2 && <Phone shot="/screens/home.webp" alt="ShowShelf Home with a continue watching card" width={l.w} priority />}
                {i === 3 && <Phone shot="/screens/calendar.webp" alt="ShowShelf release calendar" width={l.w} />}
              </Layer>
            ))}
          </Stage>
        </div>
        <div className="md:hidden">
          <Stage designWidth={540} designHeight={640}>
            {mobile.map((l, i) => (
              <Layer key={i} l={l} scroll={scrollYProgress} mx={mx} my={my}>
                {i === 0 && <Phone shot="/screens/library.webp" alt="ShowShelf Library" width={l.w} />}
                {i === 1 && <Phone shot="/screens/home.webp" alt="ShowShelf Home" width={l.w} priority />}
                {i === 2 && <Phone shot="/screens/calendar.webp" alt="ShowShelf release calendar" width={l.w} />}
              </Layer>
            ))}
          </Stage>
        </div>
        <p className="mt-2 text-center text-xs text-mute/70">Home, Library and Calendar are real app screenshots. The title page is recreated from the app's interface.</p>
      </div>

      <a href="#features" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-mute lg:block">
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  );
}
