import { asset } from "./site";

export type Poster = { id: string; title: string; src: string; year?: number; score?: number; kind: "movie" | "series" | "anime"; baked?: boolean };

const p = (id: string, title: string, kind: Poster["kind"], year?: number, score?: number, baked?: boolean): Poster => ({
  id, title, kind, year, score, baked, src: asset(`/posters/${id}.webp`),
});

/** Posters and scores are taken from the app's own screens (TMDB data). */
export const posters = {
  clayface: p("clayface", "Clayface", "movie", 2026, 7.6),
  avengers: p("avengers", "Avengers: Doomsday", "movie", 2026),
  families: p("families", "Between Families", "movie", undefined, 7.8, true),
  hunger: p("hunger", "The Hunger Games: Sunrise on the Reaping", "movie", undefined, 7.6, true),
  spiderman: p("spiderman", "Spider-Man: Brand New Day", "movie", 2026, 8.4),
  bighero: p("bighero", "Big Hero 6", "movie", 2014, 7.7, true),
  edward: p("edward", "Edward Scissorhands", "movie", 1990, 7.7, true),
  incredibles: p("incredibles", "The Incredibles", "movie", 2004, 7.7, true),
  rings: p("rings", "The Lord of the Rings: The Rings of Power", "series", 2022, 7.2),
  gilmore: p("gilmore", "Gilmore Girls", "series", 2000, 7.9),
  ozark: p("ozark", "Ozark", "series"),
  dahmer: p("dahmer", "DAHMER - Monster", "series"),
};

export type DiscoverTab = "trending" | "movies" | "series" | "anime" | "top";

export const discoverTabs: { id: DiscoverTab; label: string; blurb: string }[] = [
  { id: "trending", label: "Trending", blurb: "What everyone is watching this week." },
  { id: "movies", label: "Popular movies", blurb: "Big releases and quiet favourites." },
  { id: "series", label: "Popular series", blurb: "Your next binge, a click away." },
  { id: "anime", label: "Anime", blurb: "Anime discovery, powered by Jikan." },
  { id: "top", label: "Top rated", blurb: "The titles people rate highest." },
];

export const discoverRails: Record<Exclude<DiscoverTab, "anime">, Poster[]> = {
  trending: [posters.clayface, posters.avengers, posters.spiderman, posters.hunger, posters.families, posters.rings],
  movies: [posters.avengers, posters.families, posters.hunger, posters.spiderman, posters.clayface, posters.bighero],
  series: [posters.rings, posters.gilmore, posters.ozark, posters.dahmer],
  top: [posters.spiderman, posters.gilmore, posters.families, posters.bighero, posters.edward, posters.incredibles],
};

export const genres = ["Drama", "Sci-Fi", "Thriller", "Mystery", "Action", "Adventure", "Crime", "Animation"];
export const animeGenres = ["Action", "Adventure", "Fantasy", "Sci-Fi", "Romance", "Comedy"];

export type Status = "watching" | "completed" | "plan" | "onhold" | "dropped";
export const statusLabel: Record<Status, string> = {
  watching: "Watching", completed: "Completed", plan: "Plan to watch", onhold: "On hold", dropped: "Dropped",
};

/** Illustrative shelf for the Library demo. The first six mirror the app screenshot. */
export const shelf: { poster: Poster; status: Status; rating: number; added: number }[] = [
  { poster: posters.clayface, status: "plan", rating: 0, added: 9 },
  { poster: posters.rings, status: "watching", rating: 4, added: 8 },
  { poster: posters.gilmore, status: "completed", rating: 5, added: 7 },
  { poster: posters.spiderman, status: "completed", rating: 4, added: 6 },
  { poster: posters.ozark, status: "completed", rating: 5, added: 5 },
  { poster: posters.dahmer, status: "completed", rating: 4, added: 4 },
  { poster: posters.avengers, status: "onhold", rating: 0, added: 3 },
  { poster: posters.bighero, status: "completed", rating: 4, added: 2 },
  { poster: posters.edward, status: "dropped", rating: 2, added: 1 },
];
