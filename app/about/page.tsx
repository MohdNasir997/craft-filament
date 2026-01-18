import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import AboutHero from "@/components/sections/about-hero";
import MissionSection from "@/components/sections/mission-section";
import LaboratorySection from "@/components/sections/laboratory-section";
import EcoThreadSection from "@/components/sections/eco-thread-section";

export const metadata: Metadata = {
  title: "About Us | Craft Filament Engineering",
  description: "Learn about Craft Filament's precision engineering approach, R&D focus, laboratory testing, and Eco-Thread sustainability initiative.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen industrial-grid">
      <Navbar />
      <main>
        <AboutHero />
        <MissionSection />
        <LaboratorySection />
        <EcoThreadSection />
      </main>
      <Footer />
    </div>
  );
}
