import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { applyPath } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

// Must match the real file name inside public/images.
const campusPhoto = "/images/vs.png";

type SealProps = {
  text: string;
  year: number;
  className?: string;
};

/** Round seal: the academy name runs around the edge, the year sits in the centre. */
function Seal({ text, year, className }: SealProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-24 w-24 items-center justify-center rounded-full border border-accent bg-paper sm:h-28 sm:w-28",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
        <defs>
          <path
            id="seal-ring"
            d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
          />
        </defs>
        <text fontSize="8.5" fontWeight="600" className="fill-navy">
          <textPath href="#seal-ring" textLength="292" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>

      <div className="text-center">
        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-accent-ink">
          Since
        </p>
        <p className="font-serif text-2xl leading-none font-semibold text-navy sm:text-3xl">
          {year}
        </p>
      </div>
    </div>
  );
}

/** One headline line that rises out from behind a mask. */
function HeadlineLine({
  delay,
  children,
}: {
  delay: string;
  children: ReactNode;
}) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <span
        className="line-rise block"
        style={{ "--line-delay": delay } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}

export function HeroSection() {
  const { name, established, location, contact } = siteConfig;
  const sealText = `${name} · ${location.city} · `.toUpperCase();

  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <Container className="py-12 sm:py-16 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Text column */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                People&apos;s Colony, {location.city}
              </p>
            </Reveal>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
              <HeadlineLine delay="0.1s">Building Strong</HeadlineLine>{" "}
              <HeadlineLine delay="0.2s">Foundations for a</HeadlineLine>{" "}
              <HeadlineLine delay="0.3s">
                <em className="font-medium text-primary">Brighter Future.</em>
              </HeadlineLine>
            </h1>

            <Reveal delay={0.45}>
              <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
                Quality education, dedicated teaching and a supportive learning
                environment for boys and girls, from Class 1 to Class 12.
              </p>
            </Reveal>

            <Reveal delay={0.55}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={applyPath} size="lg">
                  Apply Now
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Button>
                <Button href="/academics" variant="outline" size="lg">
                  Explore Academics
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted">
                Questions? Call or WhatsApp{" "}
                <a
                  href={`tel:+${contact.whatsapp}`}
                  className="font-semibold text-navy underline decoration-accent decoration-2 underline-offset-4 hover:text-primary"
                >
                  {contact.phone}
                </a>
              </p>
            </Reveal>
          </div>

          {/* Arch photo column */}
          <div className="relative lg:col-span-5">
            {/* Navy backdrop: a band on mobile, a right-hand panel on desktop */}
            <div
              aria-hidden="true"
              className="absolute -right-[100vw] -bottom-24 -left-[100vw] -z-10 top-1/2 bg-navy lg:right-[-50vw] lg:-bottom-48 lg:left-1/4 lg:-top-48"
            />

            <Reveal delay={0.2}>
              <figure className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -right-3 -bottom-3 h-full w-full rounded-t-full rounded-b-sm border border-accent/80"
                  />

                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-sm border border-white/20 bg-surface">
                    <Image
                      src={campusPhoto}
                      alt="The Virtual Science Academy campus with its signboard, People's Colony, Gujranwala"
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 92vw"
                      className="object-cover object-[center_60%]"
                    />
                  </div>

                  <Seal
                    text={sealText}
                    year={established}
                    className="absolute bottom-12 -left-3 z-10 sm:-left-8 lg:-left-10"
                  />
                </div>

                <figcaption className="mt-8 text-xs tracking-wide text-white/70 lg:ml-auto lg:w-3/4 lg:text-right">
                  Our campus · X Block, People&apos;s Colony, {location.city}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}