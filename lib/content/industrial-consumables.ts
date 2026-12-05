/**
 * Content for /industrial-consumables. Edit freely.
 * The specifications below are the ones printed on the supplied product images.
 * CHECK BEFORE LAUNCH: confirm every spec, size and pack with the client, and replace the images
 * with real product photos if these are mock-ups.
 */
export interface Variant {
  name: string;
  alloy: string;
  compliance: "RoHS compliant" | "Non-RoHS";
  note: string;
}

export interface ConsumableProduct {
  id: string;
  title: string;
  text: string;
  bullets: string[];
  variants: Variant[];
  specs: { label: string; value: string }[];
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const consumables: ConsumableProduct[] = [
  {
    id: "solder-wire",
    title: "Solder wire",
    text: "Flux-cored solder wire for hand soldering, rework and repair, in lead-free and leaded alloys.",
    bullets: ["High wettability", "Smooth soldering", "Low residue"],
    variants: [
      {
        name: "Lead-free",
        alloy: "Sn99.3 / Cu0.7",
        compliance: "RoHS compliant",
        note: "For RoHS-compliant electronics assembly.",
      },
      {
        name: "Leaded",
        alloy: "Sn63 / Pb37",
        compliance: "Non-RoHS",
        note: "For applications where RoHS compliance is not required.",
      },
    ],
    specs: [
      { label: "Wire diameter", value: "0.5 mm and 0.8 mm" },
      { label: "Flux content", value: "2.2%" },
      { label: "Pack sizes", value: "250 g and 1 kg spools" },
    ],
    image: "/images/solder-wire.jpg",
    alt: "EMS Solutions India solder wire in 250 g and 1 kg spools and boxes: Sn99.3/Cu0.7 RoHS-compliant in green and Sn63/Pb37 Non-RoHS in blue, 0.5 mm and 0.8 mm, flux 2.2%",
    width: 1536,
    height: 1024,
  },
  {
    id: "solder-paste",
    title: "Solder paste",
    text: "No-clean solder paste with fine particles for stencil printing and SMT reflow assembly.",
    bullets: ["High solderability", "Low residue", "Fine particle size", "Stable performance"],
    variants: [
      {
        name: "Lead-free",
        alloy: "Sn99.3 / Cu0.7",
        compliance: "RoHS compliant",
        note: "For RoHS-compliant SMT assembly.",
      },
      {
        name: "Leaded",
        alloy: "Sn63 / Pb37",
        compliance: "Non-RoHS",
        note: "For applications where RoHS compliance is not required.",
      },
    ],
    specs: [
      { label: "Particle size", value: "25–45 µm" },
      { label: "Flux type", value: "No-clean" },
      { label: "Metal content", value: "88.5%" },
      { label: "Pack size", value: "500 g jar" },
    ],
    image: "/images/solder-paste.jpg",
    alt: "EMS Solutions India solder paste in 500 g jars: Sn99.3/Cu0.7 RoHS-compliant with a green lid and Sn63/Pb37 Non-RoHS with a blue lid, no-clean flux, particle size 25 to 45 micron",
    width: 1536,
    height: 1024,
  },
];
