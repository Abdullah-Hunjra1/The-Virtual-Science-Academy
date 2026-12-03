import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { applyPath } from "@/data/navigation";

export function SupplementaryPreparationSection() {
  return (
    <section className="section-y border-t border-line bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Also Offered"
              title="Supplementary Examination Preparation"
            />
          </div>

          <Reveal className="lg:col-span-7">
            <p className="text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              Preparing for supplementary examinations? Get academic guidance
              and focused preparation to work towards your educational goals.
            </p>
            <p className="mt-5 text-base leading-8 text-muted">
              Work on subject understanding and examination preparation, and
              keep moving forward towards your academic goals.
            </p>
            <div className="mt-8">
              <Button href={applyPath} size="lg">
                Enquire about admission
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}