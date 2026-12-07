import { Clapperboard, Tv, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHead } from "../ui/Bits";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { PosterCard } from "../ui/Poster";
import { posters, type Poster } from "@/lib/data";

type Fan = { p: Poster; x: string; y: string; r: number; w: string; z: number };

function Panel({
  icon, name, kicker, blurb, bullets, children, tone,
}: { icon: ReactNode; name: string; kicker: string; blurb: string; bullets: string[]; children: ReactNode; tone: string }) {
  return (
    <StaggerItem className="group/p relative min-h-[520px] overflow-hidden rounded-[28px] hairline bg-surface outline-none transition-[flex-grow] duration-700 ease-[var(--ease-out)] lg:min-h-0 lg:flex-1 lg:hover:grow-[1.9] lg:focus-within:grow-[1.9]">
      <div tabIndex={0} className="absolute inset-0 rounded-[28px] outline-none" aria-label={`${name}: ${blurb}`} />
      <div aria-hidden className="absolute inset-0 transition-opacity duration-700" style={{ background: tone }} />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(17,18,22,.95),transparent_60%)]" />
      <div className="relative flex h-full flex-col justify-between p-7 sm:p-9">
        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-lime backdrop-blur-sm transition-transform duration-500 group-hover/p:rotate-[-8deg] group-hover/p:scale-110">{icon}</span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">{kicker}</span>
        </div>
        <div className="relative z-10 mt-[300px] lg:mt-[340px]">
          <h3 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">{name}</h3>
          <p className="mt-3 max-w-xs text-[15px] text-white/70">{blurb}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {bullets.map((b) => (
              <li key={b} className="rounded-full bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/80 transition-colors group-hover/p:bg-lime/15 group-hover/p:text-lime">{b}</li>
            ))}
          </ul>
        </div>
      </div>
      {children}
    </StaggerItem>
  );
}

function FanPosters({ fans }: { fans: Fan[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[70px] h-[300px]">
      {fans.map((f, i) => (
        <div
          key={f.p.id}
          className="absolute transition-transform duration-700 ease-[var(--ease-spring)]"
          style={{ left: f.x, top: f.y, width: f.w, zIndex: f.z, ["--r" as string]: `${f.r}deg` }}
        >
          <div className="[transform:rotate(var(--r))] transition-transform duration-700 ease-[var(--ease-spring)] group-hover/p:[transform:translateY(-14px)_rotate(calc(var(--r)*1.5))]" style={{ transitionDelay: `${i * 40}ms` }}>
            <PosterCard poster={f.p} tilt={false} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Original artwork for anime: no third-party posters, just the brand's own shapes. */
function AnimeArt() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[60px] h-[320px] overflow-hidden">
      <svg viewBox="0 0 400 320" className="absolute left-1/2 top-0 h-full w-[130%] -translate-x-1/2 transition-transform duration-1000 ease-[var(--ease-out)] group-hover/p:scale-110 group-hover/p:rotate-3">
        <defs>
          <radialGradient id="sun" cx="50%" cy="62%" r="55%">
            <stop offset="0" stopColor="#c6ff4d" stopOpacity=".95" />
            <stop offset=".35" stopColor="#c6ff4d" stopOpacity=".25" />
            <stop offset="1" stopColor="#c6ff4d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="190" r="170" fill="url(#sun)" />
        {Array.from({ length: 28 }).map((_, i) => {
          const a = (i / 28) * Math.PI * 2;
          return <line key={i} x1={200 + Math.cos(a) * 60} y1={190 + Math.sin(a) * 60} x2={200 + Math.cos(a) * 260} y2={190 + Math.sin(a) * 260} stroke="#c6ff4d" strokeOpacity={i % 2 ? 0.08 : 0.16} strokeWidth={i % 2 ? 1 : 2} />;
        })}
        <circle cx="200" cy="190" r="64" fill="#111216" stroke="#c6ff4d" strokeWidth="2" />
        <text x="200" y="208" textAnchor="middle" fontSize="54" fontWeight="700" fill="#c6ff4d" fontFamily="var(--font-display)">ア</text>
      </svg>
    </div>
  );
}

export function Categories() {
  return (
    <section id="features" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHead n="01" eyebrow="Categories" title="One home for" accent="everything you watch." />
        <Stagger className="mt-14 flex flex-col gap-4 lg:h-[680px] lg:flex-row" stagger={0.12}>
          <Panel
            icon={<Clapperboard size={20} />} name="Movies" kicker="Films"
            blurb="Trending releases, long-time favourites and every rating you give."
            bullets={["Watchlist", "Your rating", "IMDb · RT · Metacritic"]}
            tone="linear-gradient(160deg,#3a1d12 0%,#15110f 60%)"
          >
            <FanPosters fans={[
              { p: posters.spiderman, x: "6%", y: "26px", r: -9, w: "34%", z: 1 },
              { p: posters.avengers, x: "32%", y: "0px", r: 0, w: "37%", z: 3 },
              { p: posters.families, x: "60%", y: "34px", r: 9, w: "32%", z: 2 },
            ]} />
          </Panel>
          <Panel
            icon={<Tv size={20} />} name="Series" kicker="TV shows"
            blurb="Tick off episodes, finish seasons, and watch the ring fill as you go."
            bullets={["Episode tracking", "Seasons", "Up next"]}
            tone="linear-gradient(160deg,#10303a 0%,#101418 60%)"
          >
            <FanPosters fans={[
              { p: posters.ozark, x: "4%", y: "30px", r: -10, w: "28%", z: 1 },
              { p: posters.rings, x: "27%", y: "0px", r: -2, w: "34%", z: 3 },
              { p: posters.gilmore, x: "55%", y: "10px", r: 5, w: "28%", z: 2 },
              { p: posters.dahmer, x: "72%", y: "46px", r: 11, w: "24%", z: 1 },
            ]} />
          </Panel>
          <Panel
            icon={<Sparkles size={20} />} name="Anime" kicker="Anime"
            blurb="Discover anime and read MyAnimeList reviews, right next to everything else."
            bullets={["Jikan data", "MyAnimeList reviews", "Same shelf"]}
            tone="linear-gradient(160deg,#1e2a10 0%,#12150e 60%)"
          >
            <AnimeArt />
          </Panel>
        </Stagger>
        <Reveal><p className="mt-6 text-xs text-mute/80">Poster artwork shown is supplied through TMDB and belongs to its respective owners. Anime artwork on this page is original.</p></Reveal>
      </div>
    </section>
  );
}
