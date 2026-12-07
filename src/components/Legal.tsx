import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "./ui/Logo";
import { Footer } from "./Footer";
import { site } from "@/lib/site";

export function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className="container-x flex items-center justify-between py-6">
        <a href={`${site.basePath}/`} aria-label="ShowShelf home"><Wordmark height={34} /></a>
        <a href={`${site.basePath}/`} className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-lime"><ArrowLeft size={16} /> Back to site</a>
      </header>
      <main className="container-x max-w-3xl py-16 sm:py-24">
        <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime">Legal</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-3 text-sm text-mute">Last updated {updated}</p>
        <p className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.06] p-4 text-sm text-white/80">This page describes how the ShowShelf app works today. It is a plain-language summary and should be reviewed by the app's owner before the app is published.</p>
        <div className="mt-10 space-y-10 text-[17px] text-white/80 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-lime [&_a]:underline [&_a]:underline-offset-4">{children}</div>
      </main>
      <Footer />
    </>
  );
}
