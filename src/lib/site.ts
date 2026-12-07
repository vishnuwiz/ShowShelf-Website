/**
 * Root configuration for the whole site (links, URL, base path).
 * next.config.ts reads from here too. Set a store URL to a string and its button goes live.
 */
export const site = {
  name: "ShowShelf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://showshelfapp.netlify.app",
  tagline: "Every story. One shelf.",
  description:
    "ShowShelf is a personal tracker for movies, series and anime. Discover, collect and keep track of every story you love.",
  stores: {
    googlePlay: null as string | null, // e.g. "https://play.google.com/store/apps/details?id=..."
    appStore: null as string | null,   // e.g. "https://apps.apple.com/app/id..."
  },
  github: "https://github.com/vishnuwiz/ShowShelf",
  contact: "https://github.com/vishnuwiz/ShowShelf/issues",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
};

/** Prefix a public asset path with the configured base path. */
export const asset = (p: string) => `${site.basePath}${p}`;
