import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { turnaroundTiers, volumeBands } from "@/lib/content/pcb-assembly";

/** Turnaround options plus the volume ladder from prototype to production. */
export function Turnaround() {
  return (
    <section aria-labelledby="turnaround-title" className="border-t border-hairline py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="turnaround-title"
          label="Turnaround"
          title="As fast as you need it."
          intro="Choose the speed that fits your project. Times start once files are approved and parts are in hand."
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16">
          {turnaroundTiers.map((t, i) => (
            <Reveal
              as="li"
              key={t.name}
              delay={i * 0.08}
              className={`spot relative overflow-hidden rounded-2xl border p-7 md:p-8 ${
                t.featured ? "border-accent/60 bg-surface" : "border-hairline bg-surface/60"
              }`}
            >
              {t.featured && (
                <span className="bg-brand-button absolute top-5 right-5 rounded-full px-3 py-1 text-[0.6875rem] font-medium text-white">
                  Most chosen
                </span>
              )}
              <p className="label text-accent">{t.name}</p>
              <p className="text-brand-gradient mt-5 font-display text-[2.25rem] leading-none font-medium tracking-[-0.03em]">
                {t.time}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed">{t.text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10">
          <p className="label text-muted">No minimum order: one line from 1 board to volume</p>
          <ol className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-hairline md:grid-cols-4">
            {volumeBands.map((v, i) => (
              <li key={v.qty} className="relative border-hairline p-5 odd:border-r md:border-r md:last:border-r-0 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0">
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute bottom-0 left-0 h-[3px]"
                  style={{ width: `${(i + 1) * 25}%`, opacity: 0.3 + i * 0.23 }}
                />
                <p className="font-display text-[1.5rem] font-medium text-ink">{v.qty}</p>
                <p className="mt-1 text-sm text-muted">{v.label}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
