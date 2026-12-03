"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { applyPath } from "@/data/navigation";
import { cn } from "@/lib/cn";

const levels = [
  {
    id: "primary",
    short: "Primary",
    level: "Primary Education",
    from: 1,
    to: 5,
    description:
      "Building strong foundations in core subjects while developing essential learning skills and curiosity.",
  },
  {
    id: "middle",
    short: "Middle",
    level: "Middle Education",
    from: 6,
    to: 8,
    description:
      "Strengthening subject knowledge and preparing students for the academic challenges of higher classes.",
  },
  {
    id: "matric",
    short: "Matric",
    level: "Matric Education",
    from: 9,
    to: 10,
    description:
      "Supporting students in their secondary education with a focus on subject understanding and examination preparation.",
  },
  {
    id: "intermediate",
    short: "Intermediate",
    level: "Intermediate Education",
    from: 11,
    to: 12,
    description:
      "Helping students develop deeper subject knowledge and prepare for their next academic steps.",
  },
];

const classNumbers = Array.from({ length: 12 }, (_, i) => i + 1);

export function AcademicLevelsSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const current = levels[active];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % levels.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + levels.length) % levels.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = levels.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="section-y bg-white">
      <Container>
        <SectionHeading
          eyebrow="Our Academic Levels"
          title="Education from Class 1 to Class 12"
          description="Explore the different academic stages covered by The Virtual Science Academy."
        />

        <Reveal className="mt-12 lg:mt-14">
          <div className="relative overflow-hidden rounded-md bg-navy text-white">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-px bg-accent/60"
            />

            <div className="grid lg:grid-cols-12">
              {/* Stage selector */}
              <div
                role="tablist"
                aria-label="Academic levels"
                className="grid grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-4 lg:border-r lg:border-white/10"
              >
                {levels.map((item, index) => {
                  const selected = index === active;

                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`level-tab-${item.id}`}
                      aria-selected={selected}
                      aria-controls="level-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={cn(
                        "flex flex-col gap-1.5 border-b border-white/10 p-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent lg:flex-row lg:items-center lg:gap-6 lg:px-8 lg:py-6",
                        index % 2 === 0 && "border-r lg:border-r-0",
                        index === levels.length - 1 && "lg:border-b-0",
                        selected
                          ? "bg-white/[0.07] text-white shadow-[inset_0_-2px_0_0_var(--accent)] lg:shadow-[inset_2px_0_0_0_var(--accent)]"
                          : "text-white/60 hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      <span className="text-xs font-semibold tracking-[0.16em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-serif text-lg font-semibold sm:text-xl">
                          {item.short}
                        </span>
                        <span className="mt-0.5 block text-sm text-white/60">
                          Class {item.from}–{item.to}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        size={18}
                        className={cn(
                          "ml-auto hidden text-accent transition-opacity lg:block",
                          selected ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Stage panel */}
              <div
                role="tabpanel"
                id="level-panel"
                aria-labelledby={`level-tab-${current.id}`}
                className="lg:col-span-8"
              >
                <motion.div
                  key={current.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full min-h-[26rem] flex-col justify-between gap-10 p-6 sm:p-10 lg:min-h-[30rem] lg:p-12"
                >
                  <div>
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      <span aria-hidden="true" className="h-px w-8 bg-accent" />
                      Stage {active + 1} of {levels.length}
                    </p>

                    <span className="sr-only">
                      Classes {current.from} to {current.to}
                    </span>
                    <p
                      aria-hidden="true"
                      className="mt-6 font-serif text-7xl leading-none font-semibold text-white sm:text-8xl lg:text-[7.5rem]"
                    >
                      {current.from}
                      <span className="text-accent">–</span>
                      {current.to}
                    </p>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-white sm:text-3xl">
                      {current.level}
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-8 text-white/75 sm:text-lg">
                      {current.description}
                    </p>
                  </div>

                  <div>
                    <div aria-hidden="true">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                        Where this stage sits in Class 1 to 12
                      </p>
                      <div className="grid grid-cols-12 gap-1.5">
                        {classNumbers.map((n) => {
                          const on = n >= current.from && n <= current.to;

                          return (
                            <div key={n}>
                              <div
                                className={cn(
                                  "h-1 transition-colors duration-500",
                                  on ? "bg-accent" : "bg-white/15",
                                )}
                              />
                              <span
                                className={cn(
                                  "mt-2 block text-center text-xs transition-colors duration-500",
                                  on
                                    ? "font-semibold text-accent"
                                    : "text-white/40",
                                )}
                              >
                                {n}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-8">
                      <Button href={applyPath} variant="accent" size="lg">
                        Enquire about admission
                        <ArrowRight
                          size={18}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                        <span className="sr-only"> for {current.level}</span>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}