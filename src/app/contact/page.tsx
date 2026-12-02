
import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactInformation } from "@/components/sections/contact/contact-information";
import { ContactMap } from "@/components/sections/contact/contact-map";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact The Virtual Science Academy in People's Colony, Gujranwala, for academic and admission enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInformation />
      <ContactMap />
    </>
  );
}
