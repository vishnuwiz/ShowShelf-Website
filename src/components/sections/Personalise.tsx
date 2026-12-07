"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Cloud, Loader2, Mail, Moon, Smartphone, Sun, UserRound, Vibrate } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { SectionHead } from "../ui/Bits";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { Switch } from "../ui/Switch";
import { Button } from "../ui/Button";
import { haptic, setHapticsEnabled } from "@/lib/haptics";
import { asset } from "@/lib/site";

// Colour tokens mirror lib/theme.dart
const themes = {
  dark: { bg: "#101114", card: "#202329", text: "#F2F3F5", sub: "#9AA0AB", line: "rgba(255,255,255,.07)", accentInk: "#C6FF4D" },
  light: { bg: "#F6F7F2", card: "#FFFFFF", text: "#14161A", sub: "#5B606A", line: "#E1E4EA", accentInk: "#4C7A00" },
};

const synced = ["Watchlist", "Statuses", "Ratings", "Watched episodes", "Reminders", "Recent searches", "Theme", "Haptics"];

export function Personalise() {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [hap, setHap] = useState(true);
  const [name, setName] = useState("Alex Rivera");
  const [user, setUser] = useState("alexr");
  const [sync, setSync] = useState<"idle" | "busy" | "done">("idle");
  const reduce = useReducedMotion();
  const t = themes[mode];

  const doSync = () => {
    if (sync === "busy") return;
    setSync("busy");
    haptic("select");
    setTimeout(() => { setSync("done"); haptic("success"); }, 1300);
  };

  return (
    <section id="personalise" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHead n="08" eyebrow="Made for you" title="Yours on every" accent="device." lead="Dark or light, haptics on or off, a profile that looks like you. Sign in and your shelf follows you everywhere." />

        <div className="grid-cols-1 mt-16 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="h-full rounded-[28px] hairline bg-surface p-6 sm:p-9">
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-lime">Appearance & motion</p>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div><p className="font-semibold">Theme</p><p className="text-sm text-mute">Dark or light, saved with your library.</p></div>
                <div role="group" aria-label="Theme" className="flex rounded-full border border-line bg-ink p-1">
                  {([["dark", Moon], ["light", Sun]] as const).map(([m, I]) => (
                    <button key={m} aria-pressed={mode === m} onClick={() => { haptic("select"); setMode(m); }} className={clsx("relative flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold capitalize transition-colors", mode === m ? "text-lime-ink" : "text-mute")}>
                      {mode === m && <motion.span layoutId="theme-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                      <I size={15} className="relative" /><span className="relative">{m}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6">
                <div><p className="flex items-center gap-2 font-semibold"><Vibrate size={16} className="text-lime" /> Haptic feedback</p><p className="text-sm text-mute">A tap you can feel on ticks, stars and finished series.</p></div>
                <Switch on={hap} onChange={(v) => { setHap(v); setHapticsEnabled(v); if (v) haptic("success"); }} label="Haptic feedback" />
              </div>
              <p className="mt-3 text-xs text-mute">On a phone that supports it, this page vibrates as the demos do. Desktop browsers do not.</p>

              <div className="mt-6 border-t border-line pt-6">
                <p className="font-semibold">Reduce motion</p>
                <p className="mt-1 text-sm text-mute">Follows your device. When it is on, animations play as instant changes. This site does the same.</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-xs font-medium"><span className={clsx("h-2 w-2 rounded-full", reduce ? "bg-lime" : "bg-white/30")} /> Your device: reduce motion {reduce ? "on" : "off"}</p>
              </div>

              <div className="mt-6 border-t border-line pt-6">
                <p className="mb-3 flex items-center gap-2 font-semibold"><UserRound size={16} className="text-lime" /> Edit profile</p>
                <div className="grid-cols-1 grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm"><span className="mb-1 block text-mute">Display name</span>
                    <input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} className="h-11 w-full rounded-xl border border-line bg-ink px-4 outline-none focus:border-lime/60" /></label>
                  <label className="block text-sm"><span className="mb-1 block text-mute">Username</span>
                    <input value={user} maxLength={16} onChange={(e) => setUser(e.target.value.replace(/[^a-z0-9_]/gi, "").toLowerCase())} className="h-11 w-full rounded-xl border border-line bg-ink px-4 outline-none focus:border-lime/60" /></label>
                </div>
              </div>
            </div>
          </Reveal>

          {/* live preview, themed with the app's tokens */}
          <Reveal delay={0.1}>
            <div className="relative grid h-full place-items-center overflow-hidden rounded-[28px] hairline bg-[radial-gradient(70%_60%_at_50%_40%,rgba(198,255,77,.10),transparent)] p-6 sm:p-9">
              <motion.div animate={{ backgroundColor: t.bg, color: t.text, borderColor: mode === "light" ? "rgba(17,18,22,.16)" : "rgba(255,255,255,.12)" }} transition={{ duration: 0.4 }} className="w-full max-w-[340px] rounded-[34px] border-[6px] p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset("/brand/avatar.webp")} alt="Profile avatar" width={64} height={64} className="h-16 w-16 rounded-2xl" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xl font-bold">{name || "Your name"}</p>
                    <p className="truncate text-sm" style={{ color: t.sub }}>@{user || "username"} · joined 2026</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {[["6", "Movies watched"], ["7", "Series completed"]].map(([n, l]) => (
                    <motion.div key={l} animate={{ backgroundColor: t.card, borderColor: t.line }} className="rounded-2xl border p-3.5"><p className="font-display text-2xl font-bold">{n}</p><p className="text-xs" style={{ color: t.sub }}>{l}</p></motion.div>
                  ))}
                </div>
                <motion.div animate={{ backgroundColor: t.card, borderColor: t.line }} className="mt-2.5 rounded-2xl border p-3.5">
                  <p className="mb-2 text-xs font-semibold" style={{ color: t.sub }}>Appearance</p>
                  <div className="flex rounded-full p-1" style={{ background: mode === "light" ? "#EEF0F4" : "#16181d" }}>
                    {(["dark", "light"] as const).map((m) => <span key={m} className="flex-1 rounded-full py-1.5 text-center text-xs font-semibold capitalize transition-colors" style={mode === m ? { background: "#C6FF4D", color: "#101114" } : { color: t.sub }}>{m}</span>)}
                  </div>
                </motion.div>
                <div className="mt-4 h-10 rounded-full text-center text-sm font-semibold leading-10" style={{ background: "#C6FF4D", color: "#101114" }}>Discover something</div>
              </motion.div>
              <p className="mt-5 text-xs text-mute">Live preview using the app's colour tokens.</p>
            </div>
          </Reveal>
        </div>

        {/* auth and sync */}
        <Stagger className="grid-cols-1 mt-5 grid gap-5 lg:grid-cols-3" stagger={0.1}>
          <StaggerItem className="lg:col-span-1">
            <div className="h-full rounded-[28px] hairline bg-surface p-6 sm:p-8">
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-lime">Sign in</p>
              <h3 className="mt-3 font-display text-2xl font-bold">Firebase authentication</h3>
              <ul className="mt-5 space-y-2.5">
                {[[Mail, "Email and password", "With password reset by email"], [UserRound, "Google account", "A guest keeps their shelf when they sign in"], [Smartphone, "Continue as guest", "Your shelf stays on this device"]].map(([I, a, b]) => {
                  const Icon = I as typeof Mail;
                  return (
                    <li key={a as string} className="flex items-start gap-3 rounded-2xl border border-line bg-ink p-3.5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime/12 text-lime"><Icon size={17} /></span>
                      <span><span className="block text-sm font-semibold">{a as string}</span><span className="text-xs text-mute">{b as string}</span></span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </StaggerItem>
          <StaggerItem className="lg:col-span-2">
            <div className="h-full rounded-[28px] hairline bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-lime">Cloud sync</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">Your library follows you</h3>
                  <p className="mt-2 max-w-md text-sm text-mute">Sign in and your shelf is saved to your account, then follows you to every device you sign in on.</p>
                </div>
                <Button onClick={doSync} variant={sync === "done" ? "ghost" : "primary"} disabled={sync === "busy"}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={sync} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }} className="flex items-center gap-2">
                      {sync === "busy" ? <Loader2 size={17} className="animate-spin" /> : sync === "done" ? <Check size={17} className="text-lime" /> : <Cloud size={17} />}
                      {sync === "busy" ? "Syncing" : sync === "done" ? "Synced" : "Sync now"}
                    </motion.span>
                  </AnimatePresence>
                </Button>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2">
                {synced.map((s, i) => (
                  <motion.li key={s} animate={{ borderColor: sync === "done" ? "rgba(198,255,77,.5)" : "rgba(255,255,255,.08)", color: sync === "done" ? "#c6ff4d" : "#f2f3f5" }} transition={{ delay: sync === "done" ? i * 0.06 : 0 }} className="rounded-full border px-3.5 py-1.5 text-sm">{s}</motion.li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-mute">Demo of the Data &amp; sync screen. Nothing is sent from this page.</p>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
