"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts into place the first time it scrolls into view. */
export function Reveal({
  children, delay = 0, y = 28, className, as = "div",
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "p" | "span" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease }}
    >
      {children}
    </Tag>
  );
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 140, damping: 18, mass: 0.9 } },
};

/** Staggers its <StaggerItem> children as the group enters view. */
export function Stagger({
  children, className, stagger = 0.07, delay = 0,
}: { children: ReactNode; className?: string; stagger?: number; delay?: number }) {
  return (
    <motion.div
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}

/** Headline that rises word by word. Keeps the full text readable by screen readers. */
export function SplitHeading({
  text, className, as = "h2", delay = 0, accent,
}: { text: string; className?: string; as?: "h1" | "h2" | "h3"; delay?: number; accent?: string }) {
  const Tag = motion[as];
  // "\n" in text or accent starts a new line. Accent words are tinted lime.
  const tokens: { w: string; a: boolean; br?: boolean }[] = [];
  const push = (str: string, a: boolean) =>
    str.split("\n").forEach((line, li) => {
      if (li > 0) tokens.push({ w: "", a, br: true });
      line.split(" ").filter(Boolean).forEach((w) => tokens.push({ w, a }));
    });
  push(text, false);
  if (accent) { if (accent.startsWith("\n")) tokens.push({ w: "", a: false, br: true }); push(accent.replace(/^\n/, ""), true); }
  const plain = [text, accent].filter(Boolean).join(" ").replace(/\s*\n\s*/g, " ");
  return (
    <Tag
      className={className}
      aria-label={plain}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={container(0.055, delay)}
    >
      {tokens.map((o, i) =>
        o.br ? <br key={i} aria-hidden /> : (
          <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
            <motion.span
              className={"inline-block " + (o.a ? "text-lime" : "")}
              variants={{ hidden: { y: "108%" }, show: { y: 0, transition: { duration: 0.85, ease } } }}
            >
              {o.w}&nbsp;
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}
