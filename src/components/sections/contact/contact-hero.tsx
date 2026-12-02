import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function ContactHero() {
  const { contact } = siteConfig;

  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Contact Us
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              We Would Love to{" "}
              <em className="font-medium text-primary">Hear From You.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Have questions about admissions, academic programs or our
              academy? Get in touch, or visit our campus in{" "}
              {siteConfig.location.city}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:+${contact.whatsapp}`} size="lg">
                Call {contact.phone}
              </Button>
              <Button
                href={`https://wa.me/${contact.whatsapp}`}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}