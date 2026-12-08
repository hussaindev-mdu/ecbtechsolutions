"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { services } from "@/lib/services";

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * Services showcase. Large screens: an index of services on the left; hovering or focusing one
 * swaps the large photo panel on the right. Small screens: stacked photo cards.
 */
export function Services({ showHeader = true }: { showHeader?: boolean } = {}) {
  const [active, setActive] = useState(0);
  const cur = services[active];

  return (
    <section id="services" aria-labelledby={showHeader ? "services-title" : undefined} className="relative py-24 md:py-32">
      <div className="container-x">
        {showHeader && (
          <SectionHeader
            id="services-title"
            label="What we do"
            title="Everything your product needs, in one place."
            intro="Design it, fabricate it, assemble it, house it, source the parts and protect your line. One team in Coimbatore."
          />
        )}

        {/* ---------- Large screens: index + preview ---------- */}
        <div className={`hidden gap-10 lg:grid lg:grid-cols-12 ${showHeader ? "mt-16" : ""}`}>
          <ul className="lg:col-span-6 xl:col-span-5">
            {services.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.href} className="border-b border-hairline first:border-t">
                  <Link
                    href={s.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex items-center gap-6 py-5 pr-2"
                  >
                    {on && (
                      <motion.span
                        layoutId="svc-row"
                        aria-hidden
                        className="absolute inset-y-0 -left-4 -right-4 rounded-xl bg-surface"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                    <span className={`relative font-mono text-xs transition-colors ${on ? "text-brand-gradient" : "text-muted"}`}>
                      {pad(i)}
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span
                        className={`block font-display text-[1.625rem] leading-tight font-medium tracking-[-0.02em] transition-colors duration-300 xl:text-[1.875rem] ${
                          on ? "text-ink" : "text-ink/55"
                        }`}
                      >
                        {s.name}
                      </span>
                    </span>
                    <span
                      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-precise ${
                        on ? "translate-x-0 border-accent bg-accent text-white opacity-100" : "-translate-x-2 border-hairline-strong opacity-0"
                      }`}
                    >
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-6 xl:col-span-7">
            <div data-theme="dark" className="sticky top-28 aspect-[4/3.4] overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 shadow-[0_40px_90px_-40px_var(--shadow-brand)]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={cur.href}
                  src={asset(cur.image)}
                  alt=""
                  style={{ objectPosition: cur.position }}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#020914]/95 via-[#020914]/25 via-45% to-transparent" />
              <span aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-[2px]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={cur.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-x-0 bottom-0 p-8 xl:p-10"
                >
                  <p className="label text-teal">
                    {pad(active)} / {pad(services.length - 1)}
                  </p>
                  <p className="mt-3 font-display text-[2rem] leading-tight font-medium text-white">{cur.name}</p>
                  <p className="mt-3 max-w-md text-[1rem] leading-relaxed text-white/75">{cur.text}</p>
                  <Link
                    href={cur.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#020914] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Explore {cur.name}
                    <Icon name="arrowRight" size={15} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ---------- Small screens: stacked photo cards ---------- */}
        <ul className={`grid gap-4 sm:grid-cols-2 lg:hidden ${showHeader ? "mt-12" : ""}`}>
          {services.map((s, i) => (
            <Reveal as="li" key={s.href} delay={(i % 2) * 0.06}>
              <Link
                href={s.href}
                data-theme="dark"
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface ring-1 ring-white/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static photographic crop */}
                <img
                  src={asset(s.image)}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: s.position }}
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.7]"
                />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#020914] via-[#020914]/50 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="font-mono text-xs text-teal">{pad(i)}</span>
                  <span className="mt-1.5 flex items-center justify-between gap-3">
                    <span className="font-display text-[1.375rem] leading-tight font-medium text-white">{s.name}</span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 text-white">
                      <Icon name="arrowRight" size={15} />
                    </span>
                  </span>
                  <span className="mt-1.5 block text-[0.875rem] leading-snug text-white/70">{s.text}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
