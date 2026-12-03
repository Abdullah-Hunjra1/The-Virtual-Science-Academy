import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { applyPath } from "@/data/navigation";
import { cn } from "@/lib/cn";

// `offset` makes the columns rise from left to right on large screens (a staircase).
const stages = [
  {
    range: "1–5",
    level: "Primary Education",
    description:
      "Building essential academic skills and a strong foundation for future learning.",
    offset: "lg:mt-24",
  },
  {
    range: "6–8",
    level: "Middle Education",
    description:
      "Strengthening subject knowledge and developing independent learning skills.",
    offset: "lg:mt-16",
  },
  {
    range: "9–10",
    level: "Matriculation",
    description:
      "Focused academic learning and preparation for matriculation examinations.",
    offset: "lg:mt-8",
  },
  {
    range: "11–12",
    level: "Intermediate",
    description:
      "Supporting students through their higher secondary academic journey.",
    offset: "lg:mt-0",
  },
];

export function AcademicsSection() {
  return (
    <section className="section-y bg-surface">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Academics"
            title="One Academy, Every Stage from Class 1 to Class 12"
            description="Each stage builds on the one before it, so students can keep growing in the same place."
          />
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
          >
            Explore academics
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <ol className="grid gap-10 lg:grid-cols-4 lg:items-start lg:gap-8">
            {stages.map((stage) => (
              <li
                key={stage.level}
                className={cn(
                  "border-l-2 border-line pl-6 lg:border-t-2 lg:border-l-0 lg:border-navy lg:pt-6 lg:pl-0",
                  stage.offset,
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
                  Class
                </p>
                <p className="mt-1 font-serif text-5xl font-semibold leading-none text-primary">
                  {stage.range}
                </p>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy">
                  {stage.level}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Supplementary examinations */}
        <Reveal className="mt-16 lg:mt-20">
          <div className="grid gap-4 border-y border-line py-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink lg:col-span-2">
              Also offered
            </p>
            <div className="lg:col-span-7">
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Supplementary Examination Preparation
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
                Preparing for supplementary examinations? Get academic
                guidance and focused preparation to work towards your
                educational goals.
              </p>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <Link
                href={applyPath}
                className="inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
              >
                Enquire about admission
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}