import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { MarketingSections } from "./Sections";

export function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06070d] text-white">
      <Nav />
      <Hero />
      <MarketingSections />
    </main>
  );
}
