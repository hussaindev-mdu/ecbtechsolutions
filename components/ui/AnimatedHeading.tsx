"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Heading whose words rise into view one after another (masked), the first time it scrolls into view.
 * Non-string titles are rendered as-is.
 */
export function AnimatedHeading({
  as = "h2",
  id,
  className,
  children,
  delay = 0,
  onMount = false,
}: {
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
  /** Animate on load (page headers) instead of when scrolled into view. */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  if (typeof children !== "string" || reduce) {
    return (
      <Tag id={id} className={className}>
        {children}
      </Tag>
    );
  }
  const words = children.split(" ");
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag id={id} className={className} aria-label={children}>
      <motion.span
        aria-hidden
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: 0.06, delayChildren: delay }}
        className="inline"
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "105%", rotate: 4, opacity: 0 },
                show: { y: 0, rotate: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
