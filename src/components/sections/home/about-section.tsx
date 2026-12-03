import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

const facts = [
  { label: "Located in", value: "People's Colony" },
  { label: "Classes", value: "1 to 12" },
  { label: "Students", value: "Boys & girls" },
  { label: "Serving families", value: `Since ${siteConfig.established}` },
];

export function AboutSection() {
  return (
    <section className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Our Academy"
              title="Education That Helps Students Move Forward"
            />
          </div>

          <Reveal className="lg:col-span-7">
            <p className="text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              {siteConfig.name} is an educational institute in People&apos;s
              Colony, {siteConfig.location.city}, providing academic education
              for boys and girls from Class 1 to Class 12.
            </p>

            <blockquote className="mt-8 border-l-2 border-accent pl-6 font-serif text-2xl leading-snug text-navy italic sm:text-[1.7rem]">
              A strong educational foundation helps students build confidence,
              develop understanding and prepare for future academic challenges.
            </blockquote>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
            >
              Discover Our Academy
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 lg:mt-20">
          <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="py-6 pr-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-serif text-xl text-navy sm:text-2xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}