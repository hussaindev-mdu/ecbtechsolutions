import { Icon, type IconName } from "@/components/ui/Icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * PLACEHOLDER VALUES: every figure below is an EXAMPLE and has not been confirmed by the client.
 * Replace `value` and `detail` with the real capabilities of the line before launch.
 */
const capabilities: { icon: IconName; label: string; value: string; unit?: string; detail: string }[] = [
  { icon: "passives", label: "Board size", value: "450 × 350", unit: "mm", detail: "Maximum board size. Minimum 50 × 50 mm." }, // PLACEHOLDER
  { icon: "chip", label: "Smallest component", value: "0201", unit: "imperial", detail: "Chip components, placed with high-speed accuracy." }, // PLACEHOLDER
  { icon: "connector", label: "Fine pitch", value: "0.4", unit: "mm", detail: "QFP pitch. BGA down to 0.5 mm." }, // PLACEHOLDER
  { icon: "partner", label: "Production volume", value: "1 → 10,000+", unit: "boards / month", detail: "From a single prototype to volume production." }, // PLACEHOLDER
  { icon: "inspect", label: "Inspection", value: "SPI + AOI", detail: "3D solder paste inspection and automated optical inspection, plus visual QC." }, // PLACEHOLDER
  { icon: "clock", label: "Turnaround", value: "3–5", unit: "working days", detail: "Typical lead time for prototype builds." }, // PLACEHOLDER
];

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="section-glow relative border-t border-hairline py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="capabilities-title"
            label="Capabilities"
            title="What our line can build."
            intro="The numbers that matter when you choose an assembly partner. Need something specific? Send your design and we will confirm."
          />
          <Reveal className="md:pb-1">
            <QuoteLink enquiry="PCB Assembly" variant="secondary" icon="arrowRight">
              Check your design
            </QuoteLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal
              as="li"
              key={c.label}
              delay={(i % 3) * 0.06}
              className="group relative flex flex-col bg-surface p-7 transition-colors duration-500 ease-precise hover:bg-surface-2 md:p-9"
            >
              <span
                aria-hidden
                className="bg-brand-gradient absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-precise group-hover:scale-x-100"
              />
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-hairline-strong text-teal transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
                  <Icon name={c.icon} size={21} />
                </span>
                <span className="font-mono text-xs tracking-[0.2em] text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>

              <p className="label mt-8 text-muted">{c.label}</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5">
                <span className="text-brand-gradient font-display text-[2.5rem] leading-none font-medium tracking-[-0.03em] md:text-[3rem]">
                  {c.value}
                </span>
                {c.unit && <span className="font-mono text-[0.8125rem] text-body">{c.unit}</span>}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed">{c.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
