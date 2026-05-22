import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Stats from "@/src/components/Stats";
import Capabilities from "@/src/components/Capabilities";
import Industries from "@/src/components/Industries";
import TechStack from "@/src/components/TechStack";
import POCSection from "@/src/components/POC";
import CTA from "@/src/components/CTA";
import Footer from "@/src/components/Footer";
import EngagementModels from "@/src/components/EngagementModels";

export default function Home() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Hero />
        <Stats />
        <Capabilities />
        <Industries />
        <TechStack />
        <EngagementModels />
        <POCSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
