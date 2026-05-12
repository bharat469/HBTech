import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Stats from "@/src/components/Stats";
import Capabilities from "@/src/components/Capabilities";
import TechStack from "@/src/components/TechStack";
import CTA from "@/src/components/CTA";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Hero />
        <Stats />
        <Capabilities />
        <TechStack />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
