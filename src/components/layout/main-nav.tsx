"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { applyPath, mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

function isCurrent(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="flex items-center gap-2 xl:gap-4">
      {/* Desktop navigation */}
      <nav aria-label="Primary" className="hidden xl:block">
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

      <Button href={applyPath} size="sm" className="hidden sm:inline-flex">
        Apply Now
      </Button>

      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-navy transition-colors hover:bg-surface xl:hidden"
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
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-[0_20px_40px_-24px_rgba(12,35,64,0.35)] xl:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 pt-2 pb-6 sm:px-6">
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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={applyPath}
                size="lg"
                className="w-full sm:w-auto sm:hidden"
                onClick={() => setOpenPath(null)}
              >
                Apply Now
              </Button>
              <a
                href={`tel:+${siteConfig.contact.whatsapp}`}
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-navy hover:text-primary sm:justify-start"
              >
                <Phone size={16} aria-hidden="true" className="text-accent-ink" />
                Call {siteConfig.contact.phone}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}