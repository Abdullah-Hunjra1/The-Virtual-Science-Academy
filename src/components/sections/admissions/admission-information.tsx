import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    number: "01",
    title: "Make an enquiry",
    description:
      "Contact the academy by phone or WhatsApp, or use the enquiry form below.",
  },
  {
    number: "02",
    title: "Visit the academy",
    description:
      "Visit our campus to discuss available classes and admission-related information.",
  },
  {
    number: "03",
    title: "Discuss admission",
    description:
      "Speak with the academy team about admission requirements and next steps.",
  },
];

export function AdmissionInformation() {
  return (
    <section className="section-y bg-white">
      <Container>
        <SectionHeading
          eyebrow="Admission Process"
          title="Getting Started Is Simple"
          description="Three steps to begin your admission enquiry at The Virtual Science Academy."
        />

        <Reveal className="mt-14">
          <ol className="grid md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <li
                key={step.number}
                className="relative border-l border-line pb-10 pl-8 last:pb-0 md:border-t md:border-l-0 md:pt-8 md:pb-0 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent md:-top-[5px] md:left-0"
                />
                <p className="font-serif text-5xl leading-none text-primary">
                  {step.number}
                </p>
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-7 text-muted sm:text-base">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-4 border-y border-line py-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-navy">
                Prefer to apply in person?
              </h3>
              <p className="mt-1 text-sm text-muted sm:text-base">
                Parents and students are welcome to visit our campus to discuss
                admission directly.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
            >
              Find our campus
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}