"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DURATION, EASE } from "@/lib/motion";

/**
 * PLACEHOLDER TESTIMONIALS: these quotes, names and companies are invented examples.
 * Replace them with real client reviews (with permission) before launch.
 */
const testimonials = [
  {
    quote:
      "PLACEHOLDER: They assembled our prototype batch in days and the boards worked first time. Having components and assembly with one team saved us weeks.",
    name: "Client Name",
    role: "Hardware Lead, Company Name",
  },
  {
    quote:
      "PLACEHOLDER: Clear communication, inspection reports with every lot and a team we can visit in Coimbatore. Exactly what we needed for production.",
    name: "Client Name",
    role: "Operations Manager, Company Name",
  },
  {
    quote:
      "PLACEHOLDER: We moved our ESD supplies and our SMT work to EMS Solutions India. One partner, consistent quality, quick turnaround.",
    name: "Client Name",
    role: "Founder, Company Name",
  },
];

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const t = testimonials[index];

  return (
    <section aria-labelledby="testimonials-title" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <SectionHeader id="testimonials-title" className="lg:col-span-4" label="Client words" title="Trusted by people who build." />
        <div
          className="lg:col-span-8"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative min-h-[17rem] border-t border-hairline pt-10 md:min-h-[15rem]">
            <span aria-hidden className="absolute left-0 top-0 h-px w-16 bg-accent" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: DURATION.fast, ease: EASE }}
              >
                <blockquote className="font-display text-xl leading-snug text-ink md:text-[1.75rem] md:leading-[1.3]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex flex-col gap-1">
                  <span className="text-sm font-medium text-ink">{t.name}</span>
                  <span className="label text-muted">{t.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className="group grid h-8 place-items-center"
                >
                  <span
                    className={`block h-px transition-[width,background-color] duration-500 ease-precise ${
                      i === index ? "w-10 bg-accent" : "w-5 bg-hairline-strong group-hover:bg-body"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {(
                [
                  [-1, "chevronLeft", "Previous testimonial"],
                  [1, "chevronRight", "Next testimonial"],
                ] as const
              ).map(([dir, icon, label]) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => go(dir)}
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-[3px] border border-hairline-strong text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <Icon name={icon} size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
