import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";

export function Header() {
  const { contact, established } = siteConfig;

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
            Since {established} · Classes 1 to 12 · Boys and girls
          </p>
        </Container>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <Container className="flex h-16 items-center justify-between gap-3 sm:gap-4 lg:h-[4.5rem]">
          {/* The logo may shrink on very small phones so Apply Now always fits */}
          <Link href="/" className="flex min-w-0 shrink items-center">
            <Logo
              eager
              className="w-[36vw] max-w-full sm:w-50 lg:w-60 xl:w-56"
            />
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