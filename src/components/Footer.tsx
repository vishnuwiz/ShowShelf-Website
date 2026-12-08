import { Github } from "./ui/GithubIcon";
import { Wordmark } from "./ui/Logo";
import { site } from "@/lib/site";

const nav = [["Features", "#features"], ["Discover", "#discover"], ["About", "#about"], ["FAQ", "#faq"], ["Download", "#download"], ["Web app", site.webApp]];
const legal = [["Privacy Policy", "/privacy/"], ["Terms of Service", "/terms/"]];

export function Footer() {
  const base = site.basePath;
  return (
    <footer className="border-t border-line bg-[#0c0d10]">
      <div className="grid-cols-1 container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark height={38} />
          <p className="mt-5 max-w-xs text-sm text-mute">A personal tracker for movies, series and anime. Discover, collect and keep track of every story you love.</p>
        </div>
        <nav aria-label="Footer"><h2 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white/50">Explore</h2>
          <ul className="space-y-2.5 text-sm">{nav.map(([l, h]) => <li key={l}><a className="text-mute transition-colors hover:text-lime" href={h.startsWith("#") ? `${base || ""}/${h}` : h}>{l}</a></li>)}</ul></nav>
        <nav aria-label="Legal"><h2 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white/50">Legal</h2>
          <ul className="space-y-2.5 text-sm">{legal.map(([l, h]) => <li key={l}><a className="text-mute transition-colors hover:text-lime" href={`${base}${h}`}>{l}</a></li>)}</ul></nav>
        <div><h2 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white/50">Connect</h2>
          <ul className="space-y-2.5 text-sm">
            <li><a className="text-mute transition-colors hover:text-lime" href={site.contact} target="_blank" rel="noopener noreferrer">Contact</a></li>
            <li><a className="inline-flex items-center gap-2 text-mute transition-colors hover:text-lime" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a></li>
          </ul></div>
      </div>
      <div className="border-t border-line">
        <div className="container-x space-y-3 py-8 text-xs leading-relaxed text-mute/80">
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB. Movie and series data, posters and images are provided by TMDB. Scores are provided by OMDb. Anime data is provided by Jikan from MyAnimeList.</p>
          <p>IMDb, Rotten Tomatoes, Metacritic and MyAnimeList are trademarks of their respective owners. ShowShelf is not affiliated with or endorsed by them. Poster artwork belongs to its respective rights holders.</p>
          <p>© {new Date().getFullYear()} ShowShelf.</p>
        </div>
      </div>
    </footer>
  );
}
