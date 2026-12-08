import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

/* Reusable content sections for the service pages. Content lives in lib/content/*. */

export interface Feature {
  icon?: IconName;
  title: string;
  text: string;
  bullets?: string[];
  tag?: string;
}

export interface Step {
  title: string;
  text: string;
  time?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

function Section({
  id,
  label,
  title,
  intro,
  tinted = false,
  aside,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-hairline py-24 md:py-32 ${tinted ? "bg-surface/40" : ""}`}
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader id={`${id}-title`} label={label} title={title} intro={intro} />
          {aside && <Reveal className="md:pb-1">{aside}</Reveal>}
        </div>
        <div className="mt-14 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** Cards with an icon, title, text and optional bullet list. */
export function FeatureCards({
  id,
  label,
  title,
  intro,
  items,
  columns = 3,
  tinted,
  aside,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  items: Feature[];
  columns?: 2 | 3 | 4;
  tinted?: boolean;
  aside?: ReactNode;
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Section id={id} label={label} title={title} intro={intro} tinted={tinted} aside={aside}>
      <ul className={`grid gap-4 ${cols}`}>
        {items.map((f, i) => (
          <Reveal
            as="li"
            key={f.title}
            delay={(i % columns) * 0.05}
            className="spot group relative flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface/70 p-6 transition-colors duration-500 ease-precise hover:border-hairline-strong md:p-7"
          >
            <span
              aria-hidden
              className="bg-brand-gradient absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-precise group-hover:scale-x-100"
            />
            {f.icon && (
              <span className="grid h-11 w-11 place-items-center rounded-md border border-hairline-strong text-teal">
                <Icon name={f.icon} size={22} />
              </span>
            )}
            {f.tag && <p className={`label text-accent ${f.icon ? "mt-6" : ""}`}>{f.tag}</p>}
            <h3 className={`${f.icon || f.tag ? "mt-4" : ""} text-[1.125rem] leading-snug font-medium`}>{f.title}</h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{f.text}</p>
            {f.bullets && (
              <ul className="mt-5 space-y-2 text-sm">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-teal" />
                    <span className="text-ink/80">{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** Numbered process, horizontal on large screens. */
export function ProcessSteps({
  id,
  label,
  title,
  intro,
  steps,
  tinted,
  aside,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  steps: Step[];
  tinted?: boolean;
  aside?: ReactNode;
}) {
  return (
    <Section id={id} label={label} title={title} intro={intro} tinted={tinted} aside={aside}>
      <ol
        className={`grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline md:grid-cols-2 ${
          { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-3", 9: "lg:grid-cols-3" }[steps.length] ?? "lg:grid-cols-5"
        }`}
      >
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06} className="relative flex flex-col bg-bg p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="text-brand-gradient font-mono text-2xl font-light">{String(i + 1).padStart(2, "0")}</span>
              {s.time && <span className="label text-muted">{s.time}</span>}
            </div>
            <h3 className="mt-6 text-[1.0625rem] leading-snug font-medium">{s.title}</h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** Two-column checklist (e.g. "what to send for a quote"). */
export function Checklist({
  id,
  label,
  title,
  intro,
  items,
  tinted,
  aside,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  items: string[];
  tinted?: boolean;
  aside?: ReactNode;
}) {
  return (
    <Section id={id} label={label} title={title} intro={intro} tinted={tinted} aside={aside}>
      <ul className="grid gap-x-10 border-t border-hairline md:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-4 border-b border-hairline py-5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal/15 text-teal">
              <Icon name="check" size={14} />
            </span>
            <span className="text-ink/90">{it}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** FAQ accordion (native details/summary: accessible, no JS) plus FAQPage structured data. */
export function Faq({ id, title, items }: { id: string; title: string; items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section id={id} label="FAQ" title={title}>
      <div className="grid gap-x-12 lg:grid-cols-2">
        {[items.slice(0, Math.ceil(items.length / 2)), items.slice(Math.ceil(items.length / 2))].map((col, c) => (
          <div key={c} className="border-t border-hairline">
            {col.map((f) => (
              <details key={f.q} className="group border-b border-hairline">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-[1rem] font-medium text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="mt-1 grid h-5 w-5 shrink-0 place-items-center text-accent transition-transform duration-300 group-open:rotate-45"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" stroke="currentColor" strokeWidth="1.6" fill="none">
                      <path d="M8 2v12M2 8h12" />
                    </svg>
                  </span>
                </summary>
                <p className="-mt-1 pb-6 pr-10 text-[0.9375rem] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </Section>
  );
}
