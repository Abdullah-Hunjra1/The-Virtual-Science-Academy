"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

const { contact, location } = siteConfig;

const faqs = [
  {
    question: "Is The Virtual Science Academy an online academy?",
    answer: `No. The Virtual Science Academy is a physical educational institute located in ${location.city}, ${location.country}.`,
  },
  {
    question: "Where is The Virtual Science Academy located?",
    answer: `The Virtual Science Academy is located at ${contact.address}.`,
  },
  {
    question: "Which classes are offered at the academy?",
    answer:
      "The academy offers academic education from Class 1 to Class 12, covering Primary, Middle, Matric and Intermediate levels.",
  },
  {
    question: "Are admissions open for both boys and girls?",
    answer:
      "Yes, the academy provides educational opportunities for both boys and girls.",
  },
  {
    question: "Do you provide supplementary examination preparation?",
    answer:
      "Yes, supplementary examination preparation is included among the academy's academic offerings.",
  },
  {
    question: "How can I enquire about admission?",
    answer:
      "You can use the enquiry form on our Admissions page, contact the academy by phone or WhatsApp, or visit our physical campus.",
  },
  {
    question: "Can parents visit the academy?",
    answer:
      "Yes, parents and students can visit our campus in People's Colony, Gujranwala, for admission-related enquiries.",
  },
  {
    question: "How can I contact the academy?",
    answer: `You can call or WhatsApp us at ${contact.phone}, or email us at ${contact.email}.`,
  },
];

export function FAQList() {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  return (
    <section className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <SectionHeading
              eyebrow="Help & Information"
              title="Quick Answers for Students and Parents"
              description="Answers to some common questions about the academy, classes and admissions."
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <ol className="border-t border-navy">
                {faqs.map((faq, index) => {
                  const isOpen = openItems.includes(index);
                  const buttonId = `faq-button-${index}`;
                  const panelId = `faq-panel-${index}`;

                  return (
                    <li key={faq.question} className="border-b border-line">
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(index)}
                          className="group flex w-full items-start gap-4 py-6 text-left sm:gap-6"
                        >
                          <span
                            aria-hidden="true"
                            className="w-7 shrink-0 pt-1 font-serif text-base text-accent-ink sm:w-8 sm:text-lg"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 font-serif text-lg font-semibold leading-snug text-navy transition-colors group-hover:text-primary sm:text-xl">
                            {faq.question}
                          </span>
                          <Plus
                            aria-hidden="true"
                            size={22}
                            className={cn(
                              "mt-0.5 shrink-0 text-accent-ink transition-transform duration-300 motion-reduce:transition-none",
                              isOpen && "rotate-45",
                            )}
                          />
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        inert={!isOpen}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-7 pl-11 text-base leading-8 text-muted sm:pl-14">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>

            <Reveal className="mt-12">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy">
                    Still have a question?
                  </h3>
                  <p className="mt-1 text-sm text-muted sm:text-base">
                    Call or message us and we will be happy to help.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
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
                    WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}