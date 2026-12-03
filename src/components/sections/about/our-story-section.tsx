import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const principles = [
  {
    lead: "Strong academic",
    key: "foundations",
    description:
      "We help students develop a clear understanding of their subjects and strengthen their academic foundations.",
  },
  {
    lead: "A supportive",
    key: "environment",
    description:
      "Students learn better when they feel supported, encouraged and guided.",
  },
  {
    lead: "Focus on student",
    key: "progress",
    description:
      "Our aim is to help students improve their knowledge, build confidence and work towards their academic goals.",
  },
];

export function OurStorySection() {
  return (
    <>
      {/* Story */}
      <section className="section-y bg-white">
        <Container>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Who We Are
            </p>
            <h2 className="mt-5 max-w-4xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
              A Place to{" "}
              <em className="font-medium text-primary">Learn, Grow</em> and
              Move Forward.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 border-t border-navy pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-16 lg:pt-12">
            <Reveal className="lg:col-span-5">
              <p className="font-serif text-2xl leading-snug text-navy sm:text-[1.7rem]">
                Education is more than completing a syllabus. It is about
                developing{" "}
                <em className="text-primary">understanding, confidence</em> and
                the ability to face new challenges.
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="space-y-5 text-base leading-8 text-muted sm:text-lg sm:leading-9 lg:col-span-7"
            >
              <p className="first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.85] first-letter:font-semibold first-letter:text-primary">
                The Virtual Science Academy is based in People&apos;s Colony,
                Gujranwala, Pakistan. We provide academic education for boys
                and girls from Primary to Intermediate level, including Middle,
                Matric and supplementary examination preparation.
              </p>
              <p>
                We believe every student deserves proper guidance,
                encouragement and an opportunity to make academic progress.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Our Principles"
            title="What Guides Our Work"
          />

          <Reveal className="mt-12 lg:mt-14">
            <ul className="border-t border-navy">
              {principles.map((item) => (
                <li
                  key={item.key}
                  className="group relative grid gap-4 border-b border-line py-8 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 group-hover:after:scale-x-100 hover:after:scale-x-100 motion-reduce:after:transition-none lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-12"
                >
                  <h3 className="font-serif text-3xl font-semibold leading-[1.1] text-navy transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:text-4xl lg:col-span-7 lg:text-5xl">
                    {item.lead}{" "}
                    <em className="font-medium text-primary">{item.key}</em>
                  </h3>
                  <p className="max-w-md text-base leading-7 text-muted sm:text-lg lg:col-span-5">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}