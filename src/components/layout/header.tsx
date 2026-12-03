import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";

import { LogoMark } from "@/components/layout/logo-mark";
import { MainNav } from "@/components/layout/main-nav";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";

export function Header() {
  const { contact, established, name } = siteConfig;

  // Stacked lockup like the signboard: "The Virtual" small, "Science Academy" large.
  // If the name ever has fewer than three words, it is shown on one line instead.
  const words = name.split(" ");
  const lead = words.length > 2 ? words.slice(0, 2).join(" ") : null;
  const main = lead ? words.slice(2).join(" ") : name;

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
        <Container className="flex h-[4.5rem] items-center justify-between gap-2 sm:gap-4 lg:h-20">
          <Link
            href="/"
            aria-label={name}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3.5"
          >
            <LogoMark />
            <span className="min-w-0">
              {lead ? (
                <span className="block text-[0.6875rem] leading-none font-semibold tracking-[0.22em] text-muted uppercase">
                  {lead}
                </span>
              ) : null}
              <span
                className={
                  lead
                    ? "mt-1 block font-serif text-[0.95rem] leading-tight font-semibold text-navy sm:text-xl"
                    : "block font-serif text-[0.95rem] leading-tight font-semibold text-navy sm:text-xl"
                }
              >
                {main}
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