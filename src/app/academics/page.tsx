import type { Metadata } from "next";
import { AcademicsHero } from "@/components/sections/academics/academics-hero";
import { AcademicLevelsSection } from "@/components/sections/academics/academic-levels-section";
import { SupplementaryPreparationSection } from "@/components/sections/academics/supplementary-preparation-section";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore Primary, Middle, Matric and Intermediate education at The Virtual Science Academy, Gujranwala.",
};

export default function AcademicsPage() {
  return (
    <>
      <AcademicsHero />
      <AcademicLevelsSection />
      <SupplementaryPreparationSection />
    </>
  );
}