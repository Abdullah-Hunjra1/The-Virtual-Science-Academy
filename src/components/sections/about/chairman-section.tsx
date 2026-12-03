import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { chairman } from "@/data/chairman";

export function ChairmanSection() {
  return (
    <section className="section-y relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent/60" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto w-full max-w-sm lg:max-w-none">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 h-full w-full rounded-md border border-accent/70"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-white/15 bg-white/5">
                  <Image
                    src={chairman.image}
                    alt={`${chairman.name}, ${chairman.title} of The Virtual Science Academy`}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 384px) 384px, 92vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Message from the {chairman.title}
            </p>

            <figure className="mt-8">
              <span
                aria-hidden="true"
                className="block font-serif text-7xl leading-none text-accent"
              >
                &ldquo;
              </span>
              <blockquote className="-mt-4 font-serif text-2xl leading-snug text-white sm:text-3xl lg:text-[2.1rem] lg:leading-[1.3]">
                {chairman.quote}
              </blockquote>

              <figcaption className="mt-8 border-l-2 border-accent pl-5">
                <p className="font-serif text-xl font-semibold text-white">
                  {chairman.name}
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {chairman.title}
                </p>
              </figcaption>
            </figure>

            <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
              <p className="flex items-baseline gap-3">
                <span className="font-serif text-6xl leading-none text-accent">
                  {chairman.experience.value}
                </span>
                <span className="max-w-[6rem] text-xs font-semibold uppercase leading-5 tracking-[0.16em] text-white/70">
                  {chairman.experience.label}
                </span>
              </p>
              <p className="max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                {chairman.intro}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}