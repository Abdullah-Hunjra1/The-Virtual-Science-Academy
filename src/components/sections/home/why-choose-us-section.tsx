import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const reasons = [
  {
    number: "01",
    title: "Experienced teachers",
    description:
      "Guidance from experienced teachers who support students throughout their academic journey.",
  },
  {
    number: "02",
    title: "One academy, Class 1 to 12",
    description:
      "Primary, middle, matriculation and intermediate under one roof, so students can continue their studies in a place they already know.",
  },
  {
    number: "03",
    title: "Boys and girls, in separate classes",
    description:
      "Education for both boys and girls in a supportive academic environment.",
  },
  {
    number: "04",
    title: "Learning that focuses on understanding",
    description:
      "We encourage students to understand concepts, strengthen their knowledge and build confidence.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why Parents Choose The Virtual Science Academy"
              description="Academic guidance, a supportive learning environment and room to progress at every stage."
            />
          </div>

          <Reveal className="lg:col-span-7">
            <ol className="border-t border-line">
              {reasons.map((reason) => (
                <li
                  key={reason.number}
                  className="group grid gap-2 border-b border-line py-8 sm:grid-cols-[5.5rem_1fr] sm:gap-6"
                >
                  <span className="font-serif text-4xl leading-none text-accent-ink transition-colors duration-300 group-hover:text-primary sm:text-5xl">
                    {reason.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-navy sm:text-2xl">
                      {reason.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-base leading-7 text-muted">
                      {reason.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}