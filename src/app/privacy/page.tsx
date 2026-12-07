import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="December 2026">
      <section><h2>This website</h2><p>This marketing website does not have accounts, does not ask for personal information and does not set tracking cookies. Interactive demos on the page run in your browser with sample data and send nothing anywhere.</p></section>
      <section><h2>The ShowShelf app</h2>
        <p>What the app stores depends on how you use it:</p>
        <ul>
          <li><strong>Guest:</strong> your shelf stays on your device and is not backed up online.</li>
          <li><strong>Signed in (email or Google):</strong> authentication is handled by Firebase Authentication. Your library (watchlist, statuses, ratings, watched episodes, reminders, recent searches, theme and haptics setting) is stored in your account in Cloud Firestore so it follows you across devices.</li>
          <li><strong>Profile:</strong> your display name, a unique username and your chosen avatar are stored with your account.</li>
          <li><strong>Reviews:</strong> if you write a review for ShowShelf members, it is stored with your username.</li>
        </ul></section>
      <section><h2>Third-party services</h2><p>To show titles, the app requests data from TMDB, OMDb and Jikan (MyAnimeList). Those requests describe the title being viewed. Each service has its own privacy policy.</p></section>
      <section><h2>Your choices</h2><p>You can use the app as a guest. You can edit your profile and sync settings in the app. To ask about your data, <a href={site.contact} target="_blank" rel="noopener noreferrer">contact us on GitHub</a>.</p></section>
    </Legal>
  );
}
