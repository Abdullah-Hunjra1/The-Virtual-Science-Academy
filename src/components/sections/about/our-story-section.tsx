import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const principles = [
  {
    number: "01",
    title: "Strong academic foundations",
    description:
      "We help students develop a clear understanding of their subjects and strengthen their academic foundations.",
  },
  {
    number: "02",
    title: "A supportive environment",
    description:
      "Students learn better when they feel supported, encouraged and guided.",
  },
  {
    number: "03",
    title: "Focus on student progress",
    description:
      "Our aim is to help students improve their knowledge, build confidence and work towards their academic goals.",
  },
];

export function OurStorySection() {
  return (
    <section className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              title="A Place to Learn, Grow and Move Forward"
            />
          </div>

          <Reveal className="space-y-5 text-base leading-8 text-muted sm:text-lg sm:leading-9 lg:col-span-7">
            <p>
              Education is more than completing a syllabus. It is about
              developing understanding, confidence and the ability to face new
              challenges.
            </p>
            <p>
              The Virtual Science Academy is based in People&apos;s Colony,
              Gujranwala, Pakistan. We provide academic education for boys and
              girls from Primary to Intermediate level, including Middle,
              Matric and supplementary examination preparation.
            </p>
            <p>
              We believe every student deserves proper guidance, encouragement
              and an opportunity to make academic progress.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <ol className="grid border-t border-navy md:grid-cols-3 md:gap-10">
            {principles.map((item) => (
              <li
                key={item.number}
                className="border-b border-line py-8 md:border-b-0"
              >
                <p className="font-serif text-4xl leading-none text-accent-ink">
                  {item.number}
                </p>
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}