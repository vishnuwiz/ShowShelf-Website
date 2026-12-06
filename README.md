# ShowShelf website

Marketing site for [ShowShelf](https://github.com/vishnuwiz/ShowShelf), the movie, series and anime tracker.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (GitHub Pages)

Settings → Pages → Deploy from a branch → `main` / root.

## Structure

```
index.html        page content
css/style.css     styles (tokens mirror the app's theme)
js/main.js        scroll-driven parallax, pinned phone tour, poster wall
assets/brand      logo, wordmark, app icon (from the app repo)
assets/fonts      Poppins and Inter (OFL)
assets/screens    app screenshots
assets/posters    poster crops used for the floating layers and wall
```

## Things to update

- Store buttons in the "Your shelf is waiting" section (`#get`) are marked *Coming soon*. Replace them with real links when the app is published.
- Swap screenshots in `assets/screens` (600 px wide WebP, status bar cropped) to refresh the tour.
- TMDB attribution in the footer is required by TMDB's terms. Keep it.
