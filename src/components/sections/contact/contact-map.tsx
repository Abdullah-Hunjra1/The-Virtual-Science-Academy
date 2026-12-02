import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { applyPath } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function ContactMap() {
  const { contact, location } = siteConfig;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address ?? "")}`;

  return (
    <section className="section-y border-t border-line bg-surface">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-white">
                <Image
                  src="/images/vs.png"
                  alt="The academy building and its signboard on the street"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 92vw"
                  className="object-cover object-[center_60%]"
                />
              </div>
              <figcaption className="mt-4 text-xs tracking-wide text-muted">
                The campus from the street. Look for the signboard.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Our Location
            </p>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.15] text-navy sm:text-4xl lg:text-[2.6rem]">
              Visit Our Campus
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Parents and students are welcome to visit The Virtual Science
              Academy for admission enquiries and further information.
            </p>

            <address className="mt-8 border-l-2 border-accent pl-5 font-serif text-xl leading-snug text-navy not-italic sm:text-2xl">
              {contact.address}
            </address>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={mapUrl}
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (opens in Google Maps)</span>
              </Button>
              <Button href={applyPath} variant="outline" size="lg">
                Admissions
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted">
              {location.city}, {location.country}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}