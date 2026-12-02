import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

type Row = {
  label: string;
  value: string;
  href: string;
  action: string;
  external?: boolean;
};

export function ContactInformation() {
  const { contact } = siteConfig;

  const instagramHandle = contact.instagramUrl
    ? contact.instagramUrl.split("/").filter(Boolean).pop()
    : undefined;

  const rows: Row[] = [
    contact.phone && {
      label: "Call",
      value: contact.phone,
      href: `tel:+${contact.whatsapp}`,
      action: "Call now",
    },
    contact.whatsapp && {
      label: "WhatsApp",
      value: contact.phone,
      href: `https://wa.me/${contact.whatsapp}`,
      action: "Open chat",
      external: true,
    },
    contact.email && {
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      action: "Send email",
    },
    contact.instagramUrl &&
      instagramHandle && {
        label: "Instagram",
        value: `@${instagramHandle}`,
        href: contact.instagramUrl,
        action: "View profile",
        external: true,
      },
  ].filter((row): row is Row => Boolean(row));

  return (
    <section className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Choose the Easiest Way to Reach Us"
              description="Call or message us on WhatsApp for the quickest reply."
            />
          </div>

          <Reveal className="lg:col-span-8">
            <ul className="border-t border-line">
              {rows.map((row) => (
                <li key={row.label} className="border-b border-line">
                  <a
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    className="group grid items-center gap-1 py-6 transition-colors hover:bg-paper sm:grid-cols-12 sm:gap-4 sm:px-3"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink sm:col-span-3">
                      {row.label}
                    </span>
                    <span className="break-all font-serif text-xl text-navy sm:col-span-6 sm:text-2xl">
                      {row.value}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary sm:col-span-3 sm:mt-0 sm:justify-end">
                      {row.action}
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                      {row.external ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}