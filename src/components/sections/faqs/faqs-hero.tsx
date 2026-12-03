import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function FAQsHero() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Frequently Asked Questions
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              Find Answers to{" "}
              <em className="font-medium text-primary">Your Questions.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Have questions about our academic programs, admissions or
              academy? Find helpful information below.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}