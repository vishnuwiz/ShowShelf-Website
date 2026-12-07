import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { Discover } from "@/components/sections/Discover";
import { Library } from "@/components/sections/Library";
import { Progress } from "@/components/sections/Progress";
import { Calendar } from "@/components/sections/Calendar";
import { Stats } from "@/components/sections/Stats";
import { Reviews } from "@/components/sections/Reviews";
import { Personalise } from "@/components/sections/Personalise";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-[70] rounded-full bg-lime px-5 py-3 font-semibold text-lime-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Categories />
        <Discover />
        <Library />
        <Progress />
        <Calendar />
        <Stats />
        <Reviews />
        <Personalise />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
