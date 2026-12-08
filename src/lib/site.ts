/** Single place to configure links. Set a store URL to a string and its button goes live. */
export const site = {
  name: "ShowShelf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishnuwiz.github.io/ShowShelf-Website",
  tagline: "Every story. One shelf.",
  description:
    "ShowShelf is a personal tracker for movies, series and anime. Discover, collect and keep track of every story you love.",
  stores: {
    googlePlay: null as string | null, // e.g. "https://play.google.com/store/apps/details?id=..."
    appStore: null as string | null,   // e.g. "https://apps.apple.com/app/id..."
  },
  /** The web app (Flutter web build copied into public/app by tool/build_web.ps1 in the app repo). */
  webApp: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/app/`,
  github: "https://github.com/vishnuwiz/ShowShelf",
  contact: "https://github.com/vishnuwiz/ShowShelf/issues",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
};

/** Prefix a public asset path with the configured base path. */
export const asset = (p: string) => `${site.basePath}${p}`;
