"use client";

import { motion } from "framer-motion";
import { ProcessButton } from "@/components/process/ProcessTrigger";
import { Icon } from "@/components/ui/Icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { siteConfig } from "@/lib/site-config";

/** Compact proof points under the hero buttons. */
function ProofChips() {
  const items = ["No minimum order", "Quotation in 24 hours", `${siteConfig.certifications.length} quality certifications`];
  return (
    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 md:mt-7" aria-label="Highlights">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2 text-[0.8125rem] text-ink/85">
          <span aria-hidden className="grid h-4 w-4 place-items-center rounded-full bg-teal/20 text-teal">
            <Icon name="check" size={11} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Hero text block. "See our process" opens the process viewer. */
export function Intro({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <H className="max-w-[17ch] text-[2.25rem] leading-[1.02] font-medium tracking-[-0.03em] md:max-w-none md:text-[clamp(2.75rem,4vw,4.25rem)]">
          PCB assembly and electronics manufacturing <span className="text-brand-gradient">in Coimbatore</span>
        </H>
        <p className="mt-4 max-w-xl text-base leading-relaxed md:mt-5 md:text-lg">
          SMT assembly, component procurement and ESD solutions under one roof.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 flex flex-wrap gap-2.5 md:mt-8 md:gap-3"
      >
        <QuoteLink icon="arrowRight" className="max-[400px]:!px-4">
          Get a quote
        </QuoteLink>
        <ProcessButton className="max-[400px]:!px-4">See our process</ProcessButton>
      </motion.div>
      <ProofChips />
    </>
  );
}
