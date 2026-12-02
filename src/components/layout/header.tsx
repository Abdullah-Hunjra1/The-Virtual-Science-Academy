import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";

import { LogoMark } from "@/components/layout/logo-mark";
import { MainNav } from "@/components/layout/main-nav";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";

export function Header() {
  const { contact, location, name } = siteConfig;

  return (
    <>
      {/* Utility bar: scrolls away, only the main bar stays sticky */}
      <div className="bg-navy text-white">
        <Container className="flex h-9 items-center justify-between text-xs tracking-wide sm:text-[0.8125rem]">
          <a
            href={`tel:+${contact.whatsapp}`}
            className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-white"
          >
            <Phone size={13} aria-hidden="true" className="text-accent" />
            <span className="sr-only">Call us on</span>
            {contact.phone}
          </a>
          <p className="hidden text-white/70 sm:block">
            Since 2006 · Classes 1 to 12 · Boys and girls
          </p>
        </Container>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <Container className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="flex min-w-0 items-center gap-3.5">
            <LogoMark />
            <span className="min-w-0">
              <span className="block truncate font-serif text-base leading-tight font-semibold text-navy sm:text-lg">
                {name}
              </span>
              <span className="mt-0.5 block text-[0.6875rem] font-semibold tracking-[0.16em] text-muted uppercase">
                {location.city}
              </span>
            </span>
          </Link>

          <Suspense
            fallback={<div className="h-11 w-11 shrink-0" aria-hidden="true" />}
          >
            <MainNav />
          </Suspense>
        </Container>
      </header>
    </>
  );
}