import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero";
import MaterialGrid from "@/components/sections/materials";
import TechSpecs from "@/components/sections/tech-specs";
import EcoFeature from "@/components/sections/eco-feature";
import CommunityGallery from "@/components/sections/gallery";
import NewsletterForm from "@/components/sections/newsletter";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col carbon-pattern">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MaterialGrid />
        <TechSpecs />
        <EcoFeature />
        <CommunityGallery />
        <NewsletterForm />
      </main>
      <Footer />
    </div>
  );
}
