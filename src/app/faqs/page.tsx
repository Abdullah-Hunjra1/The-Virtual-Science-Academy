
import type { Metadata } from "next";
import { FAQsHero } from "@/components/sections/faqs/faqs-hero";
import { FAQList } from "@/components/sections/faqs/faq-list";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Find answers to common questions about admissions, classes, academic programs, and The Virtual Science Academy in Gujranwala.",
};

export default function FAQsPage() {
  return (
    <>
      <FAQsHero />
      <FAQList />
    </>
  );
}
