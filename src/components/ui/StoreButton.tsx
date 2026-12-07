"use client";

import { motion } from "motion/react";

const Play = () => <svg aria-hidden width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2.8v18.4c0 .5.5.8.9.6l16-9.2c.4-.2.4-.8 0-1L4.9 2.2c-.4-.2-.9.1-.9.6z" /></svg>;
const Apple = () => <svg aria-hidden width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.9zM14.1 5.8c.6-.8 1.1-1.9.9-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.5 2.8-1.3z" /></svg>;

/** Store badge. With no URL configured it renders as a clearly disabled "Coming soon" button. */
export function StoreButton({ store, href }: { store: "play" | "apple"; href: string | null }) {
  const name = store === "play" ? "Google Play" : "App Store";
  const inner = (
    <>
      {store === "play" ? <Play /> : <Apple />}
      <span className="text-left leading-tight">
        <span className="block text-[11px] font-normal text-mute">{href ? (store === "play" ? "Get it on" : "Download on the") : "Coming soon to"}</span>
        <span className="block text-lg font-semibold">{name}</span>
      </span>
    </>
  );
  const cls = "inline-flex h-16 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-6 text-white transition-colors";
  if (!href) {
    return <span role="img" aria-label={`${name}, coming soon`} className={cls + " cursor-not-allowed opacity-70"}>{inner}</span>;
  }
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 400, damping: 20 }} className={cls + " hover:bg-white/10"} aria-label={`${name} (opens in a new tab)`}>
      {inner}
    </motion.a>
  );
}
