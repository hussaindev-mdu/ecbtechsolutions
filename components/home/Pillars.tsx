import Link from "next/link";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const pillars = [
  {
    id: "pcb-assembly",
    number: "01",
    title: "Electronics Manufacturing Services",
    description: "SMT PCB assembly on our own line in Coimbatore, from first prototypes to repeat production runs.",
    bullets: ["Prototype to production volumes", "SMT and through-hole assembly", "SPI and AOI inspection on every board"],
    link: { label: "See our process", href: "/process" },
  },
  {
    id: "components-pillar",
    number: "02",
    title: "Electronic Components Wholesale",
    description: "Genuine components in bulk for manufacturers, OEMs and R&D teams, sourced against your BOM.",
    bullets: ["ICs, passives, connectors and more", "Traceable, genuine parts", "BOM-based quotations"],
    link: { label: "Browse components", href: "/#components" },
  },
  {
    id: "esd-pillar",
    number: "03",
    title: "ESD Products",
    description: "Everything to set up and maintain an ESD-protected area, from mats and straps to packaging.",
    bullets: ["Mats, straps and grounding", "Bins, trays and shielding bags", "Ionizers, garments and tools"],
    link: { label: "View ESD products", href: "/#esd" },
  },
];

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="pillars-title"
          label="What we do"
          title="Three businesses. One electronics partner."
          intro="Build your boards, source the parts and protect your line, all with one team in Coimbatore."
        />

        <div className="mt-16 grid border-t border-hairline md:mt-20 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal
              as="article"
              key={p.id}
              delay={i * 0.08}
              className={`group relative flex flex-col py-10 md:px-8 md:py-12 lg:px-10 ${
                i > 0 ? "border-t border-hairline md:border-l md:border-t-0" : ""
              } ${i === 0 ? "md:pl-0 lg:pl-0" : ""} ${i === 2 ? "md:pr-0 lg:pr-0" : ""}`}
            >
              <span
                aria-hidden
                className="absolute -top-px left-0 h-px w-0 bg-accent transition-[width] duration-700 ease-precise group-hover:w-full"
              />
              <span id={p.id} className="absolute -top-20" aria-hidden />
              <span className="font-mono text-5xl font-light tracking-tight text-accent md:text-6xl">{p.number}</span>
              <h3 className="mt-8 text-xl font-medium leading-snug md:text-[1.375rem]">{p.title}</h3>
              <p className="mt-4 leading-relaxed">{p.description}</p>
              <ul className="mt-7 space-y-3 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span aria-hidden className="mt-[0.55em] h-px w-3 shrink-0 bg-accent" />
                    <span className="text-ink/80">{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={p.link.href}
                className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {p.link.label}
                <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
