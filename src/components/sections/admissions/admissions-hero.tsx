import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

export function AdmissionsHero() {
  const { contact } = siteConfig;

  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Admissions
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              Take the Next Step in Your{" "}
              <em className="font-medium text-primary">
                Educational Journey.
              </em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              We welcome students seeking quality academic education from
              Class 1 to Class 12. Get in touch with our academy to enquire
              about admissions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#admission-form" size="lg">
                Send an Enquiry
              </Button>
              <Button
                href={`tel:+${contact.whatsapp}`}
                variant="outline"
                size="lg"
              >
                Call {contact.phone}
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted">
              Boys and girls · Class 1 to 12 · Supplementary preparation
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}