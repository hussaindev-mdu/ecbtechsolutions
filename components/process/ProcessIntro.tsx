"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE } from "@/lib/motion";
import { CircuitPattern } from "@/components/ui/CircuitPattern";
import { Icon } from "@/components/ui/Icons";

export function ProcessIntro() {
  const reduce = useReducedMotion();
  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.slow, ease: EASE, delay },
  });

  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      <CircuitPattern className="-right-32 top-16 h-[460px] w-[700px]" />
      <div className="container-x relative">
        <motion.p {...item(0)} className="label flex items-center gap-3 text-accent">
          <span aria-hidden className="h-px w-6 bg-accent" />
          Our SMT process
        </motion.p>
        <motion.h1
          {...item(0.08)}
          id="process-title"
          className="mt-6 max-w-4xl text-[2.5rem] leading-[1.02] font-medium md:text-[clamp(3rem,6vw,5.25rem)]"
        >
          From bare board to finished product.
        </motion.h1>
        <motion.p {...item(0.16)} className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">
          Follow a board along our surface-mount line in Coimbatore, through printing, inspection, placement, reflow
          and final inspection.
        </motion.p>
        <motion.p {...item(0.3)} className="label mt-14 flex items-center gap-3 text-muted motion-reduce:hidden">
          Scroll to explore
          <Icon name="arrowDown" size={14} className="text-accent" />
        </motion.p>
      </div>
    </section>
  );
}
