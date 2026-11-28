"use client";

import { useTransform, type MotionValue } from "framer-motion";

/**
 * Opacity / offset / pointer-events for an overlay visible between `start` and `end` (0–1).
 * Ranges that start at 0 are visible on load; ranges that end at 1 stay visible at the end.
 *
 * Inputs must stay inside 0–1 and be non-decreasing: Framer Motion may hand scroll-linked
 * transforms to the browser's animation engine, which rejects anything else.
 */
export function useRangeFade(progress: MotionValue<number>, start: number, end: number, fade = 0.035, slide = 18) {
  const f = Math.min(fade, (end - start) / 3);
  const first = start <= 0;
  const last = end >= 1;
  const input = [Math.max(0, start), Math.max(0, start) + f, Math.min(1, end) - f, Math.min(1, end)];

  const opacity = useTransform(progress, input, [first ? 1 : 0, 1, 1, last ? 1 : 0], { clamp: true });
  const y = useTransform(progress, input, [first ? 0 : slide, 0, 0, last ? 0 : -slide * 0.5], { clamp: true });
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? "auto" : "none"));
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return { opacity, y, pointerEvents, visibility };
}
