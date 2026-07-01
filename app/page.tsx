import { HeroSection } from "@/sections/HeroSection";
import { MarqueeStrip } from "@/sections/MarqueeStrip";
import { TrustSection } from "@/sections/TrustSection";
import { HowItWorksSection } from "@/sections/HowItWorksSection";
import { ConsolesSection } from "@/sections/ConsolesSection";
import { BenefitsSection } from "@/sections/BenefitsSection";
import { PickupSection } from "@/sections/PickupSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { FAQSection } from "@/sections/FAQSection";
import { FinalCTASection } from "@/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <TrustSection />
      <HowItWorksSection />
      <ConsolesSection />
      <BenefitsSection />
      <PickupSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
