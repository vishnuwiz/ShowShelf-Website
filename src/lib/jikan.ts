"use client";

import type { Poster } from "./data";

const cdn = (path: string) => `https://cdn.myanimelist.net/images/anime/${path}`;

/**
 * Anime artwork, hot-linked from the MyAnimeList CDN (the same catalogue the app reads through Jikan).
 * No API call is needed, so the section never depends on a rate-limited request.
 * Artwork belongs to its respective owners.
 */
const ANIME: Poster[] = [
  { id: "mal-52991", title: "Frieren: Beyond Journey's End", src: cdn("1015/138006.jpg"), kind: "anime", baked: false },
  { id: "mal-51009", title: "Jujutsu Kaisen Season 2", src: cdn("1792/138022.jpg"), kind: "anime", baked: false },
  { id: "mal-38000", title: "Demon Slayer: Kimetsu no Yaiba", src: cdn("1286/99889.jpg"), kind: "anime", baked: false },
  { id: "mal-40748", title: "Jujutsu Kaisen", src: cdn("1171/109222.jpg"), kind: "anime", baked: false },
];

export function useAnime(): Poster[] {
  return ANIME;
}
