import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal, SplitHeading } from "./Reveal";

/** Numbered section label, e.g. "03 — Library". */
export function Eyebrow({ n, children, className }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={clsx("mb-5 flex items-center gap-3 font-display text-[13px] font-medium uppercase tracking-[0.2em] text-lime", className)}>
      {n && <span className="text-mute">{n}</span>}
      {n && <span aria-hidden className="h-px w-8 bg-lime/50" />}
      {children}
    </p>
  );
}

export function SectionHead({
  n, eyebrow, title, accent, lead, align = "left", id,
}: { n?: string; eyebrow: string; title: string; accent?: string; lead?: string; align?: "left" | "center"; id?: string }) {
  return (
    <header className={clsx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Reveal><Eyebrow n={n} className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow></Reveal>
      <SplitHeading text={title} accent={accent} className="h-lg" as="h2" />
      {lead && <Reveal delay={0.15}><p className="mt-6 max-w-xl text-lg text-mute text-pretty" style={align === "center" ? { marginInline: "auto" } : undefined}>{lead}</p></Reveal>}
    </header>
  );
}

/** Marks a demo as using illustrative data. */
export function DemoNote({ children = "Interactive demo with illustrative data.", className }: { children?: ReactNode; className?: string }) {
  return <p className={clsx("text-xs text-mute/80", className)}>{children}</p>;
}
