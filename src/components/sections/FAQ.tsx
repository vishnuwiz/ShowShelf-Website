"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SectionHead } from "../ui/Bits";
import { Reveal } from "../ui/Reveal";
import { haptic } from "@/lib/haptics";

const faqs = [
  ["Is ShowShelf a streaming service?", "No. ShowShelf is a personal tracking and discovery app. You use it to keep a shelf of movies, series and anime, follow your progress and see what is coming up. It does not play any video."],
  ["Where does the information come from?", "Titles, posters, cast and episode details come from TMDB. IMDb, Rotten Tomatoes and Metacritic scores come from OMDb. Anime details and reviews come from MyAnimeList through Jikan. ShowShelf members can also write reviews."],
  ["Do I need an account?", "No. You can continue as a guest and your shelf stays on your device. Sign in with email or Google and your library, ratings, watched episodes, reminders and settings follow you to every device."],
  ["What statuses can I use?", "Watching, Completed, Plan to watch, On hold and Dropped, plus your own five-star rating for every title."],
  ["Can I get reminders for new episodes?", "Yes. The release calendar shows dates for titles on your shelf and every reminder has its own switch."],
  ["Is ShowShelf affiliated with TMDB, IMDb, Rotten Tomatoes or MyAnimeList?", "No. ShowShelf uses their data and is not endorsed or certified by them. All trademarks and artwork belong to their respective owners."],
  ["Is there a web version?", "Yes. Open the web app from the button at the top of this page. It has the same features as the phone app: Home, Discover, Library, Calendar, Stats, reviews, where to watch and your profile. Sign in with the same account and your shelf is the same everywhere."],
  ["Where can I download it?", "Use the Google Play and App Store buttons at the bottom of this page. A button reads Coming soon until its store listing is live."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28 sm:py-40">
      <div className="grid-cols-1 container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHead n="10" eyebrow="FAQ" title="Good questions," accent="straight answers." />
        <Reveal delay={0.1}>
          <ul className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a], i) => {
              const on = open === i;
              return (
                <li key={q}>
                  <h3>
                    <button aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => { haptic("select"); setOpen(on ? null : i); }} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                      <span className="font-display text-lg font-bold transition-colors group-hover:text-lime sm:text-xl">{q}</span>
                      <motion.span animate={{ rotate: on ? 135 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line group-hover:border-lime/60"><Plus size={16} /></motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="max-w-2xl pb-6 text-mute">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
