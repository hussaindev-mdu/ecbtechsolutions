import { CircuitPattern } from "@/components/ui/CircuitPattern";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TileGrid } from "@/components/ui/TileGrid";
import type { IconName } from "@/components/ui/Icons";

const products: { icon: IconName; label: string }[] = [
  { icon: "mat", label: "ESD mats" },
  { icon: "strap", label: "Wrist straps & grounding" },
  { icon: "bin", label: "ESD bins & trays" },
  { icon: "bag", label: "Shielding bags" },
  { icon: "ionizer", label: "Ionizers" },
  { icon: "garment", label: "ESD footwear & garments" },
  { icon: "tools", label: "ESD tools" },
];

export function EsdSection() {
  return (
    <section
      id="esd"
      aria-labelledby="esd-title"
      className="relative overflow-hidden border-t border-hairline bg-surface/40 py-24 md:py-32"
    >
      <CircuitPattern className="-left-40 top-10 h-[420px] w-[640px]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionHeader id="esd-title" label="ESD products" title="Protect every board you handle." />
          <Reveal className="max-w-sm md:pb-1">
            <p className="leading-relaxed">
              Static control for production floors, labs and stores, the same products we use on our own line.
            </p>
          </Reveal>
        </div>
        <div className="mt-14">
          <TileGrid items={products} />
        </div>
        <Reveal className="mt-12 flex justify-start sm:justify-end">
          <QuoteLink enquiry="ESD Products" variant="secondary" icon="arrowRight">
            Ask about ESD products
          </QuoteLink>
        </Reveal>
      </div>
    </section>
  );
}
