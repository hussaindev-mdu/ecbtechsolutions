import type { ReactNode } from "react";
import { AnimatedHeading } from "./AnimatedHeading";
import { CircuitPattern } from "./CircuitPattern";
import { QuoteLink } from "./QuoteLink";
import { Reveal } from "./Reveal";
import type { EnquiryType } from "@/lib/contact-schema";

/** Top of an inner page: label pill, animated H1, intro, buttons, and an optional row of key figures. */
export function PageHeader({
  label,
  title,
  intro,
  enquiry,
  cta = "Get a quote",
  media,
  stats,
  children,
}: {
  label: string;
  title: ReactNode;
  intro: ReactNode;
  enquiry?: EnquiryType;
  cta?: string;
  /** Optional image or illustration shown beside the text on large screens. */
  media?: ReactNode;
  /** Optional key figures shown as glass tiles under the header. */
  stats?: { value: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <div className="hero-grid" />
      </div>
      <CircuitPattern className="-right-32 top-16 h-[460px] w-[700px]" />
      <div className={`container-x relative ${media ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-10" : ""}`}>
        <div className={media ? "lg:col-span-6" : undefined}>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-hairline-strong bg-surface/60 px-3.5 py-1.5 backdrop-blur">
              <span aria-hidden className="pv-dot h-1.5 w-1.5 rounded-full bg-teal" />
              <span className="label text-ink/80">{label}</span>
            </p>
          </Reveal>
          <AnimatedHeading
            as="h1"
            onMount
            delay={0.1}
            className={`mt-6 max-w-4xl text-[2.5rem] leading-[1.02] font-medium tracking-[-0.03em] ${
              media ? "md:text-[clamp(2.75rem,4vw,3.75rem)]" : "md:text-[clamp(3rem,5.6vw,4.75rem)]"
            }`}
          >
            {title}
          </AnimatedHeading>
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">{intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <QuoteLink enquiry={enquiry} icon="arrowRight">
                {cta}
              </QuoteLink>
              {children}
            </div>
          </Reveal>
        </div>
        {media && (
          <Reveal delay={0.12} className="lg:col-span-6">
            {media}
          </Reveal>
        )}
      </div>
      {stats && (
        <div className="container-x relative mt-14 md:mt-20">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={0.45 + i * 0.07}
                className="spot relative overflow-hidden rounded-xl border border-hairline bg-surface/60 p-5 backdrop-blur md:p-6"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="text-brand-gradient block font-display text-[1.75rem] leading-none font-medium tracking-[-0.03em] md:text-[2.25rem]">
                    {s.value}
                  </span>
                  <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">{s.label}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
