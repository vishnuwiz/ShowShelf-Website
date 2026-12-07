"use client";

import { useEffect, useState } from "react";
import type { Poster } from "./data";

type JikanItem = {
  mal_id: number; title: string; title_english?: string | null; score?: number | null; year?: number | null;
  images?: { webp?: { large_image_url?: string }; jpg?: { large_image_url?: string; image_url?: string } };
};

const KEY = "ss-anime-v1";
let memo: Poster[] | null = null;
let pending: Promise<Poster[]> | null = null;

/** Airing anime from Jikan (MyAnimeList), the same source the app uses. Resolves to [] if unreachable. */
function load(): Promise<Poster[]> {
  if (memo) return Promise.resolve(memo);
  try {
    const cached = sessionStorage.getItem(KEY);
    if (cached) { memo = JSON.parse(cached); return Promise.resolve(memo!); }
  } catch { /* storage unavailable */ }
  pending ??= (async () => {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 8000);
      const res = await fetch("https://api.jikan.moe/v4/seasons/now?limit=20&sfw=true", { signal: ctl.signal });
      clearTimeout(t);
      if (!res.ok) return [];
      const json = (await res.json()) as { data?: JikanItem[] };
      const seen = new Set<number>();
      const out: Poster[] = [];
      for (const a of json.data ?? []) {
        const src = a.images?.webp?.large_image_url ?? a.images?.jpg?.large_image_url ?? a.images?.jpg?.image_url;
        if (!src || seen.has(a.mal_id)) continue;
        seen.add(a.mal_id);
        out.push({ id: `mal-${a.mal_id}`, title: a.title_english || a.title, src, kind: "anime", year: a.year ?? undefined, score: a.score ?? undefined, baked: false });
        if (out.length === 8) break;
      }
      memo = out;
      try { sessionStorage.setItem(KEY, JSON.stringify(out)); } catch { /* ignore */ }
      return out;
    } catch { return []; }
  })();
  return pending;
}

/** Returns anime posters once loaded, or an empty list while loading or if the request fails. */
export function useAnime(): Poster[] {
  const [list, setList] = useState<Poster[]>([]);
  useEffect(() => { let on = true; load().then((l) => on && setList(l)); return () => { on = false; }; }, []);
  return list;
}
