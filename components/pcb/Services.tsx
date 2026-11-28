import { SectionHeader } from "@/components/ui/SectionHeader";
import { TileGrid } from "@/components/ui/TileGrid";
import type { IconName } from "@/components/ui/Icons";

const services: { icon: IconName; label: string }[] = [
  { icon: "chip", label: "Prototype assembly" },
  { icon: "connector", label: "Production runs" },
  { icon: "passives", label: "SMT & through-hole assembly" },
  { icon: "partner", label: "Assembly with component sourcing" },
  { icon: "inspect", label: "SPI & AOI inspection" },
  { icon: "clock", label: "Fast turnaround" },
  { icon: "bag", label: "ESD-safe handling & packing" },
  { icon: "pin", label: "Local support in Coimbatore" },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="border-t border-hairline py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="services-title"
          label="What we offer"
          title="Assembly, from one board to full production."
          intro="Send us your Gerber files and BOM. We can source the parts, assemble, inspect and pack your boards on our own SMT line."
        />
        <div className="mt-14">
          <TileGrid items={services} />
        </div>
      </div>
    </section>
  );
}
