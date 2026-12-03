
import type { Metadata } from "next";
import { AdmissionsHero } from "@/components/sections/admissions/admissions-hero";
import { AdmissionInformation } from "@/components/sections/admissions/admission-information";
import { AdmissionForm } from "@/components/sections/admissions/admission-form";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Enquire about admissions at The Virtual Science Academy, Gujranwala. Education for boys and girls from Class 1 to Class 12.",
};

export default function AdmissionsPage() {
  return (
    <>
      <AdmissionsHero />
      <AdmissionInformation />
      <AdmissionForm />
    </>
  );
}
