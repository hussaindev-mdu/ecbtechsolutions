"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * PLACEHOLDER NUMBERS: replace every value below with real figures before launch.
 */
const stats = [
  { value: 10, suffix: "+", label: "Years in electronics" }, // PLACEHOLDER
  { value: 500, suffix: "+", label: "Board designs assembled" }, // PLACEHOLDER
  { value: 2, suffix: "M+", label: "Components placed per month" }, // PLACEHOLDER
  { value: 150, suffix: "+", label: "Clients served" }, // PLACEHOLDER
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v).toLocaleString("en-IN")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduce]);

  return (
    <span ref={ref} aria-hidden>
      0{suffix}
    </span>
  );
}

export function NumbersBand() {
  return (
    <section aria-label="Company figures" className="border-y border-hairline bg-surface/40">
      <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={[
              "flex flex-col-reverse gap-3 border-hairline py-12 md:py-16",
              i % 2 === 1 ? "border-l pl-6 md:pl-10" : "",
              i >= 2 ? "border-t lg:border-t-0" : "",
              i > 0 ? "lg:border-l lg:pl-10" : "",
            ].join(" ")}
          >
            <dt className="label text-muted">{s.label}</dt>
            <dd className="font-mono text-4xl font-light tracking-tight text-accent md:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
              <span className="sr-only">
                {s.value}
                {s.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
