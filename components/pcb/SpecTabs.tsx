"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SpecTable } from "@/lib/content/pcb-assembly";

/** Technical capabilities per service, as tabs with an animated indicator. */
export function SpecTabs({ specs }: { specs: SpecTable[] }) {
  const [active, setActive] = useState(0);
  const cur = specs[active];
  return (
    <section aria-labelledby="specs-title" className="section-glow relative border-t border-hairline py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="specs-title"
            label="Technical capabilities"
            title="The numbers behind every build."
            intro="Pick a service to see what our line can handle. Need something outside these limits? Send your design and we will confirm."
          />
          <QuoteLink enquiry="PCB Assembly" variant="secondary" icon="arrowRight">
            Check your design
          </QuoteLink>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
          <div role="tablist" aria-label="Services" className="flex gap-2 overflow-x-auto lg:col-span-4 lg:flex-col">
            {specs.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                type="button"
                id={`spec-tab-${i}`}
                aria-selected={i === active}
                aria-controls="spec-panel"
                onClick={() => setActive(i)}
                className={`relative shrink-0 rounded-xl px-5 py-4 text-left transition-colors duration-300 ${
                  i === active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="spec-tab"
                    className="absolute inset-0 rounded-xl border border-hairline-strong bg-surface"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative flex items-center gap-4">
                  <span className={`font-mono text-xs ${i === active ? "text-brand-gradient" : ""}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1rem] font-medium whitespace-nowrap">{s.title}</span>
                </span>
              </button>
            ))}
          </div>

          <div
            id="spec-panel"
            role="tabpanel"
            aria-labelledby={`spec-tab-${active}`}
            className="relative min-h-[22rem] overflow-hidden rounded-2xl border border-hairline bg-surface p-6 md:p-9 lg:col-span-8"
          >
            <span aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-[2px]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-[1.5rem] font-medium text-ink">{cur.title}</h3>
                <p className="mt-2 text-[0.9375rem]">{cur.intro}</p>
                <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
                  {cur.rows.map(([k, v], i) => (
                    <motion.div
                      key={k}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                      className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6"
                    >
                      <dt className="label text-muted">{k}</dt>
                      <dd className="font-medium text-ink">{v}</dd>
                    </motion.div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
