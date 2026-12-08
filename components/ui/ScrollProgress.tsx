"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin brand-coloured reading progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="bg-brand-gradient pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
    />
  );
}
