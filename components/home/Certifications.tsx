import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";

/** Certification logos on white plaques (the marks are designed for light backgrounds). */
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
            label="Certified quality"
            title="Certified to the standards your industry audits."
            intro="Our quality system and workmanship meet the requirements of automotive, medical, aerospace and industrial electronics."
          />
          <Reveal className="md:pb-1">
            <p className="label text-muted">Certificates available on request</p>
          </Reveal>
        </div>

        {/* One light panel: the badges are designed for white backgrounds, so they sit together like a logo wall. */}
        <Reveal className="mt-14 overflow-hidden rounded-xl bg-[#f5f7fa] shadow-[0_40px_90px_-40px_rgba(47,139,255,0.35)] ring-1 ring-white/10 lg:mt-16">
          <ul className="grid grid-cols-2 gap-px bg-[#dde3ec] sm:grid-cols-3 lg:grid-cols-6">
            {certs.map((c) => (
              <li
                key={c.code}
                className="group flex flex-col items-center bg-[#f5f7fa] px-5 pb-7 pt-8 text-center transition-colors duration-500 hover:bg-white"
              >
                <div className="relative h-24 w-full md:h-28">
                  {/* eslint-disable-next-line @next/next/no-img-element -- small static logos, served as-is */}
                  <img
                    src={asset(c.logo)}
                    alt={`${c.code} certification`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-precise group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 font-mono text-[0.75rem] tracking-[0.08em] text-[#0b1424]">{c.code}</p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[#5a6678]">{c.scope}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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
