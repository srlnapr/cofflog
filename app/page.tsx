import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PhLabSection } from "@/components/PhLabSection";
import { MasalahSection } from "@/components/MasalahSection";
import { PillarList } from "@/components/PillarList";
import { ProcessFlow } from "@/components/ProcessFlow";
import { DashboardPreview } from "@/components/DashboardPreview";
import { ImpactCalculator } from "@/components/ImpactCalculator";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PhLabSection />
        <MasalahSection />
        <PillarList />
        <ProcessFlow />
        <DashboardPreview />
        <ImpactCalculator />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
