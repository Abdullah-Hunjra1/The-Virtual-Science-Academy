import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { LogoMark } from "@/components/layout/logo-mark";
import { Container } from "@/components/ui/container";
import { applyPath, mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";

const linkClass =
  "inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white";

export function Footer() {
  const { contact, established, location, name, description } = siteConfig;

  const mapUrl = contact.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
    : undefined;

  const whatsappDigits = contact.whatsapp
    ? contact.whatsapp.replace(/\D/g, "")
    : "";

  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}`
    : undefined;

  const instagramHandle = contact.instagramUrl
    ? contact.instagramUrl.split("/").filter(Boolean).pop()
    : undefined;

  return (
    <footer className="relative mt-auto overflow-hidden bg-navy text-white">
      {/* Gold hairline on top */}
      <div aria-hidden="true" className="h-px w-full bg-accent/60" />

      {/* Oversized monogram watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-10 select-none font-serif text-[9rem] leading-none font-semibold tracking-tight text-white/[0.04] sm:text-[14rem] lg:text-[18rem]"
      >
        VSA
      </span>

      <Container className="relative grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        {/* Brand */}
        <div className="md:col-span-12 lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <LogoMark tone="light" />
            <div>
              <p className="font-serif text-xl leading-tight font-semibold">
                {name}
              </p>
              <p className="mt-0.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-accent uppercase">
                Since {established} · {location.city}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
            {description}
          </p>
        </div>

        {/* Explore */}
        <div className="md:col-span-5 lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={applyPath}
                className="inline-flex items-center gap-1.5 font-semibold text-accent transition-colors hover:text-white"
              >
                Apply Now
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-7 lg:col-span-4">
          <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            Visit or contact us
          </h2>

          <ul className="mt-5 space-y-4 text-sm">
            {contact.address && mapUrl ? (
              <li className="flex gap-3">
                <MapPin
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent"
                />
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-6 text-white/80 transition-colors hover:text-white"
                >
                  {contact.address}
                  <span className="sr-only"> (opens in Google Maps)</span>
                </a>
              </li>
            ) : null}

            {contact.phone ? (
              <li className="flex items-center gap-3">
                <Phone
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                />
                <a
                  href={`tel:+${whatsappDigits || contact.phone.replace(/\D/g, "")}`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </li>
            ) : null}

            {whatsappUrl ? (
              <li className="flex items-center gap-3">
                <MessageCircle
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
            ) : null}

            {contact.email ? (
              <li className="flex items-center gap-3">
                <Mail
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-white/80 transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
            ) : null}

            {contact.instagramUrl && instagramHandle ? (
              <li className="flex items-center gap-3">
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                />
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Instagram · @{instagramHandle}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-1.5 pt-5 pb-24 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between xl:pb-5">
          <p>© 2026 {name}. All rights reserved.</p>
          <p>
            {location.city}, {location.country}
          </p>
        </Container>
      </div>
    </footer>
  );
}