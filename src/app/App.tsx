import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustSection } from "./components/TrustSection";
import { PlatformSection } from "./components/PlatformSection";
import { ProofSection } from "./components/ProofSection";
import { DeveloperSection } from "./components/DeveloperSection";
import { FlowSection } from "./components/FlowSection";
import { FaqSection } from "./components/FaqSection";
import { LeadFormSection } from "./components/LeadFormSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-sans selection:bg-[#00F5D4]/30 selection:text-[#00F5D4]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <PlatformSection />
        <ProofSection />
        <DeveloperSection />
        <FlowSection />
        <FaqSection />
        <LeadFormSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
