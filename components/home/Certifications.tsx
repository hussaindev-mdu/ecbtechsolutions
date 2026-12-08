import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";

/** Industry certifications & compliance: one card per certification. */
export function Certifications({ className = "" }: { className?: string }) {
  const certs = siteConfig.certifications;
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className={`section-glow relative border-t border-hairline py-24 md:py-32 ${className}`}
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="certifications-title"
            label="Certifications & compliance"
            title="Industry certifications & compliance."
            intro="Quality systems and workmanship standards that automotive, medical, aerospace and industrial customers audit us against."
          />
          <Reveal className="md:pb-1">
            <p className="label flex items-center gap-2 text-muted">
              <Icon name="file" size={14} className="text-teal" />
              Certificates available on request
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {certs.map((c, i) => (
            <Reveal
              as="li"
              key={c.code}
              delay={(i % 3) * 0.07}
              className="spot group relative flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface p-6 transition-[border-color,transform,box-shadow] duration-500 ease-precise hover:-translate-y-1 hover:border-hairline-strong hover:shadow-[0_30px_60px_-34px_var(--shadow-brand)] md:p-7"
            >
              <span
                aria-hidden
                className="bg-brand-gradient absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-precise group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                {/* Logo plaque: the marks are designed for white backgrounds. */}
                <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-hairline">
                  {/* eslint-disable-next-line @next/next/no-img-element -- small static logos, served as-is */}
                  <img
                    src={asset(c.logo)}
                    alt={`${c.code} certification logo`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain p-2.5"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1.5 text-success">
                  <Icon name="check" size={13} />
                  <span className="label">Certified</span>
                </span>
              </div>

              <p className="mt-6 font-mono text-[0.8125rem] tracking-[0.08em] text-teal">{c.code}</p>
              <h3 className="mt-2 text-[1.1875rem] leading-snug font-medium">{c.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed">{c.text}</p>
              <p className="label mt-6 border-t border-hairline pt-5 text-muted">{c.scope}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Compact logo row for the footer. */
export function CertificationStrip() {
  return (
    <ul className="grid w-full max-w-md grid-cols-6 gap-2" aria-label="Certifications">
      {siteConfig.certifications.map((c) => (
        <li key={c.code} className="relative aspect-square rounded-[4px] bg-white" title={c.code}>
          {/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
          <img src={asset(c.logo)} alt={c.code} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-1" />
        </li>
      ))}
    </ul>
  );
}
