import { HeroSection } from "@/components/sections/home/hero-section";
import { AboutSection } from "@/components/sections/home/about-section";
import { AcademicsSection } from "@/components/sections/home/academics-section";
import { WhyChooseUsSection } from "@/components/sections/home/why-choose-us-section";
import { AdmissionCTASection } from "@/components/sections/home/admission-cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <AcademicsSection />
      <WhyChooseUsSection />
      <AdmissionCTASection />
    </>
  );
}