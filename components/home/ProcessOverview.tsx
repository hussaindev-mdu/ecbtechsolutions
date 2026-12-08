"use client";

import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useProcessViewer } from "@/components/process/ProcessViewerProvider";
import { sceneThumbUrl } from "@/lib/frames";
import { processScenes } from "@/lib/process-scenes";

/** The 13 scenes as tiles. Clicking one opens the process viewer at that scene. */
export function ProcessOverview() {
  const { open } = useProcessViewer();

  return (
    <section id="process-overview" aria-labelledby="process-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="process-title"
            label="Our process"
            title="From design to dispatch, in 13 steps."
            intro="Choose any step to see how your board is made, from PCB design through the SMT line, testing and ESD-safe packing."
          />
          <Reveal className="md:pb-1">
            <button
              type="button"
              onClick={() => open(0)}
              className="group inline-flex h-12 items-center gap-2.5 rounded-[3px] border border-hairline-strong px-6 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:border-accent"
            >
              Watch the full process
              <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:mt-16 lg:grid-cols-5">
          {processScenes.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 5) * 0.05}>
              <button
                type="button"
                onClick={() => open(i)}
                data-theme="dark"
                aria-label={`Step ${i + 1}: ${s.title}${s.subtitle ? `, ${s.subtitle}` : ""}. Open the process viewer.`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface text-left ring-1 ring-white/10 transition-[box-shadow,transform] duration-500 ease-precise hover:-translate-y-1 hover:shadow-[0_26px_50px_-28px_var(--shadow-brand)] hover:ring-white/25"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- small static thumbnails */}
                <img
                  src={sceneThumbUrl(i)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.7] transition-[transform,filter] duration-700 ease-precise group-hover:scale-[1.06] group-hover:brightness-[0.85]"
                />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/30 to-transparent" />
                <span aria-hidden className="bg-brand-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-precise group-hover:scale-x-100" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-teal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug font-medium text-white">{s.short}</span>
                </span>
              </button>
            </Reveal>
          ))}

          {/* Closing tile */}
          <Reveal as="li" delay={0.1} className="col-span-2 md:col-span-1 lg:col-span-2">
            <button
              type="button"
              onClick={() => open(0)}
              className="spot group flex aspect-[4/3] h-full w-full flex-col items-start justify-between rounded-xl border border-hairline bg-surface p-5 text-left transition-[border-color,transform] duration-500 ease-precise hover:-translate-y-1 hover:border-accent md:aspect-auto md:min-h-0"
            >
              <span className="label text-accent">All 13 steps</span>
              <span>
                <span className="block font-display text-xl leading-tight font-medium text-ink md:text-2xl">Walk through the whole process</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink">
                  See our process
                  <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </span>
            </button>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
