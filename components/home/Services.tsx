import Link from "next/link";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { asset } from "@/lib/base-path";
import { frameUrl } from "@/lib/frames";

/** One card per service page. Images are cropped photographs, darkened so the page stays cohesive. */
const services = [
  {
    n: "01",
    title: "PCB Design",
    text: "Schematic design, PCB layout and DFM review, designed to be built.",
    href: "/pcb-design",
    image: asset("/images/pcb-design.jpg"),
    position: "70% 40%",
  },
  {
    n: "02",
    title: "PCB Fabrication",
    text: "Single-sided, double-sided, multilayer and metal-core boards to your Gerbers.",
    href: "/pcb-fabrication",
    image: asset("/images/pcb-fabrication.jpg"),
    position: "30% 20%",
  },
  {
    n: "03",
    title: "PCB Assembly",
    text: "SMT and through-hole assembly from prototype to mass production on our own line.",
    href: "/pcb-assembly",
    image: frameUrl("line", "desktop", 108),
    position: "50% 50%",
  },
  {
    n: "04",
    title: "Component Sourcing",
    text: "Active and passive components sourced to the MPNs on your BOM. No minimum order.",
    href: "/component-sourcing",
    image: frameUrl("line", "desktop", 225),
    position: "30% 70%",
  },
  {
    n: "05",
    title: "ESD Products",
    text: "Footwear, aprons, gloves, wrist straps, bins and trays for ESD-protected areas.",
    href: "/esd-products",
    image: asset("/images/esd-gloves.jpg"),
    position: "50% 50%",
  },
  {
    n: "06",
    title: "Industrial Consumables",
    text: "Solder wire and solder paste in lead-free and leaded alloys.",
    href: "/industrial-consumables",
    image: asset("/images/solder-paste.jpg"),
    position: "50% 12%",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="services-title"
          label="What we do"
          title="Everything your board needs, in one place."
          intro="Design it, fabricate it, source the parts, assemble it, and protect your line. One team in Coimbatore."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.href} delay={(i % 3) * 0.07}>
              <Link
                href={s.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface ring-1 ring-white/10 transition-[box-shadow,transform] duration-500 ease-precise hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(47,139,255,0.55)] hover:ring-white/25"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static photographic crop */}
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: s.position }}
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.62] saturate-[0.9] transition-[transform,filter] duration-700 ease-precise group-hover:scale-[1.05] group-hover:brightness-[0.78]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-bg via-bg/70 to-bg/5 transition-opacity duration-500"
                />
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-precise group-hover:scale-x-100"
                />
                <span className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <span className="font-mono text-xs tracking-[0.2em] text-teal">{s.n}</span>
                  <span className="mt-2 flex items-center justify-between gap-4">
                    <span className="font-display text-[1.375rem] leading-tight font-medium text-white md:text-[1.5rem]">
                      {s.title}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-[background-color,border-color,transform] duration-500 ease-precise group-hover:translate-x-0.5 group-hover:border-accent group-hover:bg-accent">
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </span>
                  <span className="mt-2 block max-w-[34ch] text-[0.9375rem] leading-snug text-white/70">{s.text}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
