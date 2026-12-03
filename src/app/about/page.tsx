
import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/about-hero";
import { OurStorySection } from "@/components/sections/about/our-story-section";
import { ChairmanSection } from "@/components/sections/about/chairman-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The Virtual Science Academy in Gujranwala, providing academic education for boys and girls from Class 1 to Class 12.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStorySection />
      <ChairmanSection />
    </>
  );
}
