import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedVisuals from "@/components/SelectedVisuals";

export default function Home() {
  return (
    <main lang="en" className="site-shell min-h-screen text-white">
      <Navbar />
      <Hero />
      <SelectedVisuals />
    </main>
  );
}
