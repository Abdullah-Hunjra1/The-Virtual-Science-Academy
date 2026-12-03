import { ArrowUpRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { applyPath } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function AdmissionCTASection() {
  const { contact, location } = siteConfig;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address ?? "")}`;
  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Assalam o Alaikum, I would like to enquire about admission.",
  )}`;

  return (
    <section className="section-y relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent/60" />

      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Admissions
            </p>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
              Give Your Future a{" "}
              <em className="font-medium text-accent">Strong Foundation.</em>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Take the next step towards your academic goals. Get in touch with
              The Virtual Science Academy to enquire about admissions.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={applyPath} variant="accent" size="lg">
                Apply Now
              </Button>
              <Button
                href={`tel:+${contact.whatsapp}`}
                variant="light"
                size="lg"
              >
                Call {contact.phone}
              </Button>
              <Button
                href={whatsappUrl}
                variant="light"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </Button>
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="border-t border-white/15 pt-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Visit the campus
            </p>

            <div className="mt-5 flex gap-3">
              <MapPin
                size={20}
                aria-hidden="true"
                className="mt-1 shrink-0 text-accent"
              />
              <address className="font-serif text-xl leading-snug text-white not-italic">
                {contact.address}
              </address>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Get directions
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in Google Maps)</span>
            </a>

            <p className="mt-8 text-sm text-white/60">
              {location.city}, {location.country}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}