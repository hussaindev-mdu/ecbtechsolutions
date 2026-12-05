import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { consumables } from "@/lib/content/industrial-consumables";

/** Product rows: image beside the description, variants and a specification table. */
export function ConsumableProducts() {
  return (
    <section aria-labelledby="consumables-title" className="pb-24 md:pb-32">
      <div className="container-x">
        <SectionHeader
          id="consumables-title"
          label="Soldering consumables"
          title="Solder wire and solder paste."
          intro="Lead-free and leaded alloys for hand soldering, rework and SMT assembly. Choose the alloy your process needs."
        />

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {consumables.map((p, i) => (
            <Reveal key={p.id} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <figure className="overflow-hidden rounded-lg bg-white ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(47,139,255,0.3)]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static image, served as-is */}
                  <img
                    src={asset(p.image)}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto w-full"
                  />
                </figure>
              </div>

              <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="label flex items-center gap-3 text-accent">
                  <span aria-hidden className="h-px w-6 bg-accent" />
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 text-[1.75rem] leading-tight font-medium md:text-[2.25rem]">{p.title}</h3>
                <p className="mt-4 leading-relaxed md:text-lg">{p.text}</p>

                <ul className="mt-6 space-y-3 text-[0.9375rem]">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-teal" />
                      <span className="text-ink/85">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {p.variants.map((v) => {
                    const green = v.compliance === "RoHS compliant";
                    return (
                      <div key={v.alloy} className="rounded-md border border-hairline bg-surface/70 p-4">
                        <span
                          className={`label inline-block rounded-full px-2.5 py-1 ${
                            green ? "bg-success/15 text-success" : "bg-accent/15 text-accent"
                          }`}
                        >
                          {v.compliance}
                        </span>
                        <p className="mt-3 font-mono text-[0.9375rem] text-ink">{v.alloy}</p>
                        <p className="mt-1 text-sm leading-snug text-muted">{v.note}</p>
                      </div>
                    );
                  })}
                </div>

                <dl className="mt-7 border-t border-hairline">
                  {p.specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-5 gap-4 border-b border-hairline py-3 text-sm">
                      <dt className="label col-span-2 pt-0.5 text-muted">{s.label}</dt>
                      <dd className="col-span-3 font-mono text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <QuoteLink enquiry="Industrial Consumables" icon="arrowRight">
                    Request a quote
                  </QuoteLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
