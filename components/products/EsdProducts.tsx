import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { esdProducts } from "@/lib/content/esd-products";

/** Featured product range: alternating image/text rows. */
export function EsdProducts() {
  return (
    <section aria-labelledby="esd-range-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="esd-range-title"
          label="Featured products"
          title="ESD products, ready to supply."
          intro="Footwear, garments, gloves, wrist straps and storage for ESD-protected areas. Tell us what you need and we will quote."
        />

        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {esdProducts.map((p, i) => (
            <Reveal key={p.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <figure
                  className={`overflow-hidden rounded-lg bg-white ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(47,139,255,0.3)] ${
                    Math.abs(p.width / p.height - 1) < 0.05 ? "mx-auto max-w-[26rem] lg:max-w-[30rem]" : ""
                  }`}
                >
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
                <div className="mt-8">
                  <QuoteLink enquiry="ESD Products" icon="arrowRight">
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
