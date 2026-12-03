"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { applyPath, mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

// Same as Tailwind's `lg` breakpoint, where the desktop navigation takes over.
const DESKTOP_QUERY = "(min-width: 64rem)";

function isCurrent(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) {
      return;
    }

    const media = window.matchMedia(DESKTOP_QUERY);
    const previousOverflow = document.body.style.overflow;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
    }

    function onBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpenPath(null);
      }
    }

    // Lock page scroll while the menu is open.
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-4">
      {/* Desktop navigation */}
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {mainNavigation.map((item) => {
            const current = isCurrent(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center px-3 text-sm font-semibold text-navy transition-colors hover:text-primary",
                    "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100",
                    current && "text-primary after:scale-x-100",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Always visible, on every screen size */}
      <Button
        href={applyPath}
        size="sm"
        className="shrink-0 whitespace-nowrap"
        onClick={() => setOpenPath(null)}
      >
        Apply Now
      </Button>

      <button
        ref={toggleRef}
        type="button"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-navy transition-colors hover:bg-surface lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpenPath(open ? null : pathname)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? (
          <X aria-hidden="true" size={22} />
        ) : (
          <Menu aria-hidden="true" size={22} />
        )}
      </button>

      {/* Mobile and tablet panel */}
      {open ? (
        <>
          {/* Dim backdrop: tap anywhere outside the panel to close */}
          <div
            aria-hidden="true"
            onClick={() => setOpenPath(null)}
            className="absolute inset-x-0 top-full h-dvh bg-navy/40 lg:hidden"
          />

          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-b border-line bg-white shadow-[0_20px_40px_-24px_rgba(12,35,64,0.35)] lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto max-w-6xl px-4 pt-2 pb-20 sm:px-6 sm:pb-6 lg:px-8"
            >
              <ul>
                {mainNavigation.map((item, index) => {
                  const current = isCurrent(pathname, item.href);

                  return (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        onClick={() => setOpenPath(null)}
                        className={cn(
                          "flex items-baseline gap-4 py-4 font-serif text-xl font-semibold text-navy transition-colors hover:text-primary",
                          current && "text-primary",
                        )}
                      >
                        <span className="w-6 font-sans text-xs font-semibold tracking-widest text-accent-ink">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <a
                href={`tel:+${siteConfig.contact.whatsapp}`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-primary"
              >
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="text-accent-ink"
                />
                Call {siteConfig.contact.phone}
              </a>
            </nav>
          </motion.div>
        </>
      ) : null}
    </div>
  );
}