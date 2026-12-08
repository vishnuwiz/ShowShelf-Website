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

Everything you are likely to change lives in `src/lib/site.ts`:

- `stores.googlePlay` / `stores.appStore`: set a URL and the "Coming soon" button becomes a live link.
- `contact`, `github`, `url`.

For a GitHub Pages project URL, build with `NEXT_PUBLIC_BASE_PATH=/ShowShelf-Website` (the included workflow does this).
In the repo go to Settings → Pages → Source: **GitHub Actions**.

## Web app

The ShowShelf web app is the Flutter app built for the web and served from `/app/` (`public/app`). Build it from the app repo and copy it here:

```powershell
cd ..\ShowShelf
.\tool\build_web.ps1        # builds and replaces public\app in this repo
```

Then commit `public/app` and push. `public/app/index.html` in git is only a placeholder until the first real build is copied over it. `netlify.toml` makes `/app/*` revalidate on every visit so a new build is picked up straight away.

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
