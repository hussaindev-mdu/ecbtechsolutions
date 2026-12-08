"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

/**
 * Section divider drawn like a PCB: two copper traces run in from the edges, step down, and connect to
 * a small chip in the centre. The traces draw themselves as the divider scrolls into view, then the
 * chip powers up and its pins light.
 */
export function TraceDivider() {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0.2 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, margin: "0px 0px -15% 0px" },
          transition: { duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] as const },
        };
  const pop = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.6 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, margin: "0px 0px -15% 0px" },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };
  const pins = [-15, -5, 5, 15];

  return (
    <div aria-hidden className="relative h-24 overflow-hidden md:h-28">
      <svg viewBox="0 0 1200 112" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <linearGradient id={`${uid}l`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--brand-from)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--brand-from)" />
          </linearGradient>
          <linearGradient id={`${uid}r`} x1="1" x2="0">
            <stop offset="0" stopColor="var(--brand-to)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--brand-to)" />
          </linearGradient>
        </defs>

        {/* Main traces */}
        <motion.path d="M0 30H420l26 26h108" stroke={`url(#${uid}l)`} strokeWidth="1.5" {...draw(0)} />
        <motion.path d="M1200 82H780l-26-26H646" stroke={`url(#${uid}r)`} strokeWidth="1.5" {...draw(0.1)} />
        {/* Secondary traces */}
        <motion.path d="M120 82H360l20-20h80" stroke="var(--color-hairline-strong)" strokeWidth="1" {...draw(0.3)} />
        <motion.path d="M1080 30H840l-20 20h-80" stroke="var(--color-hairline-strong)" strokeWidth="1" {...draw(0.35)} />

        {/* Vias */}
        <motion.circle cx="420" cy="30" r="4" stroke="var(--brand-from)" strokeWidth="1.5" fill="var(--color-bg)" {...pop(0.9)} />
        <motion.circle cx="780" cy="82" r="4" stroke="var(--brand-to)" strokeWidth="1.5" fill="var(--color-bg)" {...pop(1)} />
        <motion.circle cx="460" cy="62" r="3" fill="var(--color-hairline-strong)" {...pop(1.1)} />
        <motion.circle cx="740" cy="50" r="3" fill="var(--color-hairline-strong)" {...pop(1.1)} />

        {/* Chip */}
        <motion.g style={{ transformOrigin: "600px 56px" }} {...pop(1.2)}>
          {pins.map((d) => (
            <g key={d}>
              <rect x={600 + d - 2.5} y="28" width="5" height="8" rx="1" fill="var(--color-hairline-strong)" />
              <rect x={600 + d - 2.5} y="76" width="5" height="8" rx="1" fill="var(--color-hairline-strong)" />
            </g>
          ))}
          <rect x="554" y="53" width="8" height="6" rx="1" fill="var(--color-hairline-strong)" />
          <rect x="638" y="53" width="8" height="6" rx="1" fill="var(--color-hairline-strong)" />
          <rect x="562" y="34" width="76" height="44" rx="5" fill="var(--color-surface)" stroke="var(--color-hairline-strong)" />
          <circle cx="572" cy="44" r="2" fill="var(--color-muted)" />
          <text x="600" y="61" textAnchor="middle" fontSize="9" letterSpacing="2" fill="var(--color-muted)" fontFamily="var(--font-mono)">
            EMS
          </text>
          {/* Power-on LED */}
          <circle cx="628" cy="44" r="2.5" fill="var(--brand-to)" className={reduce ? "" : "td-led"} />
        </motion.g>
      </svg>
    </div>
  );
}
