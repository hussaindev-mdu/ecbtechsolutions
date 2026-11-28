import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * PLACEHOLDER VALUES: every spec below is an example.
 * Replace with your line's real capabilities before launch.
 */
const capabilities = [
  { label: "Board size range", value: "50 × 50 mm to 450 × 350 mm" }, // PLACEHOLDER
  { label: "Smallest component", value: "0201 (imperial)" }, // PLACEHOLDER
  { label: "Fine pitch", value: "0.4 mm QFP · 0.5 mm BGA" }, // PLACEHOLDER
  { label: "Production volumes", value: "Prototypes (1+) to 10,000+ boards / month" }, // PLACEHOLDER
  { label: "Inspection", value: "3D SPI · AOI · visual QC" }, // PLACEHOLDER
  { label: "Turnaround", value: "Prototypes in 3–5 working days" }, // PLACEHOLDER
];

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="border-t border-hairline py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <SectionHeader
          id="capabilities-title"
          className="lg:col-span-4"
          label="Capabilities"
          title="What our line can build."
        />
        <Reveal className="lg:col-span-8" delay={0.08}>
          <dl className="border-t border-hairline">
            {capabilities.map((c) => (
              <div key={c.label} className="grid gap-2 border-b border-hairline py-5 sm:grid-cols-12 sm:gap-6 md:py-6">
                <dt className="label pt-1 text-muted sm:col-span-5">{c.label}</dt>
                <dd className="font-mono text-[0.9375rem] text-ink sm:col-span-7">{c.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
