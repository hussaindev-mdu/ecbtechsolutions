"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

/** Figures come from site-config.ts, so they always match the rest of the site. */
const stats = [
  { value: siteConfig.experienceYears, suffix: "+", label: "Years of industry experience" },
  { value: siteConfig.cities.length, suffix: "", label: "Cities served" },
  { value: siteConfig.certifications.length, suffix: "", label: "Quality certifications" },
  { value: 24, suffix: "h", label: "Quotation turnaround" },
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
    <section aria-label="Company figures" className="border-y border-hairline bg-surface/60">
      <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.06}
            className={[
              "flex flex-col-reverse gap-3 border-hairline py-12 md:py-16",
              i % 2 === 1 ? "border-l pl-6 md:pl-10" : "",
              i >= 2 ? "border-t lg:border-t-0" : "",
              i > 0 ? "lg:border-l lg:pl-10" : "",
            ].join(" ")}
          >
            <dt className="label text-muted">{s.label}</dt>
            <dd className="text-brand-gradient font-display text-[2.75rem] leading-none font-medium tracking-[-0.03em] md:text-[3.5rem]">
              <CountUp value={s.value} suffix={s.suffix} />
              <span className="sr-only">
                {s.value}
                {s.suffix}
              </span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
