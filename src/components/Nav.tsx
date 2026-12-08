"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "./ui/Logo";
import { Button } from "./ui/Button";
import { site } from "@/lib/site";

const links = [
  { id: "features", label: "Features" },
  { id: "discover", label: "Discover" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const ids = ["features", "discover", "library", "progress", "calendar", "stats", "reviews", "personalise", "about", "faq", "download"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(links.some((l) => l.id === e.target.id) ? e.target.id : "")),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => { setOpen(false); menuBtn.current?.focus(); }, []);

  // Mobile menu: lock scroll, move focus in, close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open, close]);

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5"
      >
        <div
          className={clsx(
            "flex w-full max-w-[1240px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500",
            scrolled ? "hairline bg-ink/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl" : "border border-transparent bg-transparent",
          )}
        >
          <a href="#top" aria-label="ShowShelf, back to top" className="rounded-lg">
            <Wordmark height={34} />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={clsx("relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300", active === l.id ? "text-white" : "text-mute hover:text-white")}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden gap-2 sm:flex">
              <Button href="#download" size="sm" variant="ghost">Download App</Button>
              <Button href={site.webApp} size="sm">Open Web App</Button>
            </div>
            <button
              ref={menuBtn}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] transition-colors hover:bg-white/10 md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }}>
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 4%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.id}
                  ref={i === 0 ? firstLink : undefined}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.07, type: "spring", stiffness: 160, damping: 18 }}
                  className="flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl font-bold tracking-tight"
                >
                  <span className="text-sm font-medium text-lime">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <div className="flex flex-col gap-3">
                <Button href={site.webApp} size="lg" arrow className="w-full">Open Web App</Button>
                <Button href="#download" size="lg" variant="ghost" className="w-full" onClick={() => setOpen(false)}>Download App</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
