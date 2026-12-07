# ShowShelf website

Official marketing site for [ShowShelf](https://github.com/vishnuwiz/ShowShelf), the movie, series and anime tracker.

**Stack:** Next.js (static export), TypeScript, Tailwind CSS v4, Motion, Lucide.

## Develop

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint       # type check
```

## Configure

Everything you are likely to change lives in `src/lib/site.ts`, the root config for the site (`next.config.ts` reads its base path from it too):

- `stores.googlePlay` / `stores.appStore`: set a URL and the "Coming soon" button becomes a live link.
- `contact`, `github`, `url` (defaults to https://showshelfapp.netlify.app, override with `NEXT_PUBLIC_SITE_URL`).

For a GitHub Pages project URL, build with `NEXT_PUBLIC_BASE_PATH=/ShowShelf-Website` (the included workflow does this).
In the repo go to Settings → Pages → Source: **GitHub Actions**.

## Structure

```
src/app                 layout, metadata, page, /privacy, /terms
src/components/sections one file per page section
src/components/ui       Button, Phone, Poster, Ring, Stars, Switch, reveal primitives
src/lib                 site config, content data, haptics
public/screens          real app screenshots
public/posters          poster artwork (TMDB), shown with attribution
public/brand            original logo, wordmark and icon SVGs from the app repo
```

## Honesty notes

- Home, Library, Calendar, Profile and Discover phones are real screenshots. The title page and the interactive demos are recreations with illustrative data, and are labelled as such on the page.
- Third-party scores and reviews are sample UI only, with sources named. No real reviews are shown.
- Keep the TMDB attribution in the footer. Review `/privacy` and `/terms` before the app is published.

## Deploy on Netlify

`netlify.toml` runs `npm run build` and publishes `out/`. No base path is needed; the site is served from the domain root (https://showshelfapp.netlify.app).
