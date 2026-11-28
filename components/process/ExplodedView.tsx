"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArtImage } from "@/components/ui/ArtImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { explodedImage } from "@/lib/frames";
import { EASE } from "@/lib/motion";

export function ExplodedView() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="exploded-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="exploded-title"
          label="Inside our machines"
          title="Every stage of the line, opened up."
          intro="Loader, printer, SPI, pick-and-place, reflow, AOI and unloader, shown exploded so you can see what each machine does to your board."
        />
      </div>
      <motion.div
        className="mt-14 md:mt-20"
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <ArtImage
          desktop={explodedImage.desktop}
          mobile={explodedImage.mobile}
          width={explodedImage.width}
          height={explodedImage.height}
          alt="Exploded view of the SMT assembly line showing the loader, solder paste printer, inspection, pick-and-place machines, reflow oven, AOI and unloader"
          className="h-auto w-full"
        />
      </motion.div>
    </section>
  );
}
