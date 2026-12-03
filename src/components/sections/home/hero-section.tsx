import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";
import { applyPath } from "@/data/navigation";

const academicLevels = [
  { number: "01", title: "Primary", classes: "Class 1 – 5" },
  { number: "02", title: "Middle", classes: "Class 6 – 8" },
  { number: "03", title: "Matriculation", classes: "Class 9 – 10" },
  { number: "04", title: "Intermediate", classes: "Class 11 – 12" },
];

export function HeroSection() {
  return (
    <section className="bg-paper">
      <Container className="pt-12 pb-14 sm:pt-16 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text column */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                Since 2006 · {siteConfig.location.city}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
                Building Strong Foundations for a{" "}
                <em className="font-medium text-primary">Brighter Future.</em>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
                Quality education, dedicated teaching and a supportive learning
                environment for boys and girls, from Class 1 to Class 12.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={applyPath} size="lg">
                  Apply Now
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Button>
                <Button href="/academics" variant="outline" size="lg">
                  Explore Academics
                </Button>
              </div>

              <p className="mt-5 text-sm text-muted">
                Questions? Call or WhatsApp{" "}
                <a
                  href={`tel:+${siteConfig.contact.whatsapp}`}
                  className="font-semibold text-navy underline decoration-accent decoration-2 underline-offset-4 hover:text-primary"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
            </Reveal>
          </div>

          {/* Campus photo */}
          <Reveal delay={0.2} className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 h-full w-full rounded-md border border-accent/70"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-surface">
                  <Image
                    src="/images/vs.png"
                    alt="The Virtual Science Academy campus with its signboard, People's Colony, Gujranwala"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 92vw"
                    className="object-cover object-[center_60%]"
                  />
                </div>
              </div>
              <figcaption className="mt-5 text-xs tracking-wide text-muted">
                Our campus · X Block, People&apos;s Colony, {siteConfig.location.city}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Learning pathway strip */}
        <Reveal delay={0.1} className="mt-14 lg:mt-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Learning pathway
          </p>
          <ul className="grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
            {academicLevels.map((level) => (
              <li key={level.number} className="bg-paper">
                <Link
                  href="/academics"
                  className="group flex h-full flex-col p-5 transition-colors hover:bg-white sm:p-6"
                >
                  <span className="font-serif text-2xl text-accent-ink">
                    {level.number}
                  </span>
                  <span className="mt-3 font-serif text-lg font-semibold text-navy">
                    {level.title}
                  </span>
                  <span className="mt-1 flex items-center justify-between text-sm text-muted">
                    {level.classes}
                    <ArrowUpRight
                      size={16}
                      className="text-primary opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}