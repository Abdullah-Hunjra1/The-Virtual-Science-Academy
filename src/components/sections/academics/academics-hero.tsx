import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { applyPath } from "@/data/navigation";

export function AcademicsHero() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Academic Programs
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              Quality Education for Every{" "}
              <em className="font-medium text-primary">Stage of Learning.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              From early academic foundations to higher secondary education,
              we provide learning opportunities for students from Class 1 to
              Class 12.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={applyPath} size="lg">
                Apply Now
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}