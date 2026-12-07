import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms/" } };

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated="December 2026">
      <section><h2>What ShowShelf is</h2><p>ShowShelf is a personal tracking and discovery app for movies, series and anime. It does not stream or host any video.</p></section>
      <section><h2>Using the app</h2><ul><li>Use ShowShelf lawfully and respectfully, especially in reviews and usernames.</li><li>You are responsible for your account and the content you write.</li><li>We may remove reviews or usernames that break these rules.</li></ul></section>
      <section><h2>Third-party data and artwork</h2><p>Titles, posters and images are provided by TMDB. Scores are provided by OMDb. Anime data is provided by Jikan from MyAnimeList. ShowShelf is not endorsed or certified by them, and artwork belongs to its respective rights holders.</p></section>
      <section><h2>Availability</h2><p>The app and this website are provided as they are. Third-party data can be incomplete or change without notice.</p></section>
      <section><h2>Contact</h2><p>Questions about these terms? <a href={site.contact} target="_blank" rel="noopener noreferrer">Contact us on GitHub</a>.</p></section>
    </Legal>
  );
}
