import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TileGrid } from "@/components/ui/TileGrid";
import type { IconName } from "@/components/ui/Icons";

const categories: { icon: IconName; label: string }[] = [
  { icon: "chip", label: "Microcontrollers & ICs" },
  { icon: "passives", label: "Resistors & Capacitors" },
  { icon: "connector", label: "Connectors" },
  { icon: "diode", label: "Diodes & Transistors" },
  { icon: "power", label: "Power components" },
  { icon: "led", label: "LEDs & Displays" },
  { icon: "sensor", label: "Sensors" },
  { icon: "crystal", label: "Crystals & Oscillators" },
];

export function ComponentsSection() {
  return (
    <section id="components" aria-labelledby="components-title" className="py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="components-title"
            label="Electronic components wholesale"
            title="The parts your build depends on."
          />
          <Reveal className="max-w-sm md:pb-1">
            <p className="leading-relaxed">
              Active and passive components for production lines, OEMs and R&D teams, sourced to your BOM. Send us your BOM and we quote
              the full list.
            </p>
          </Reveal>
        </div>
        <div className="mt-14">
          <TileGrid items={categories} />
        </div>
        <Reveal className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-muted">Active & passive parts · No minimum order · BOM-based quotes</p>
          <QuoteLink enquiry="Electronic Components" icon="arrowRight">
            Send your BOM for a quote
          </QuoteLink>
        </Reveal>
      </div>
    </section>
  );
}
