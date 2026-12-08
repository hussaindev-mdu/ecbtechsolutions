import type { IconName } from "@/components/ui/Icons";

/** The services. Used by the header dropdown, the /services page and the home page cards. */
export interface Service {
  name: string;
  href: string;
  /** One-line description for menus and cards. */
  text: string;
  icon: IconName;
  /** Photo for cards, the menu preview and the home showcase (path before asset()). */
  image: string;
  /** CSS object-position for the photo crop. */
  position: string;
  group: "build" | "supply";
}

export const serviceGroups = [
  { id: "build", title: "Build your product" },
  { id: "supply", title: "Supply & protect" },
] as const;

export const services: Service[] = [
  {
    name: "PCB Design",
    href: "/pcb-design",
    image: "/images/pcb-design.jpg",
    position: "70% 40%",
    group: "build",
    text: "Schematic design, PCB layout and DFM review, designed to be built.",
    icon: "file",
  },
  {
    name: "PCB Fabrication",
    href: "/pcb-fabrication",
    image: "/images/pcb-fabrication.jpg",
    position: "30% 20%",
    group: "build",
    text: "Single-sided, double-sided, multilayer and metal-core boards to your Gerbers.",
    icon: "passives",
  },
  {
    name: "PCB Assembly",
    href: "/pcb-assembly",
    image: "/images/card-assembly.webp",
    position: "50% 50%",
    group: "build",
    text: "SMT and through-hole assembly from prototype to mass production on our own line.",
    icon: "chip",
  },
  {
    name: "3D Printing",
    href: "/3d-printing",
    image: "/images/3d-printing.webp",
    position: "50% 40%",
    group: "build",
    text: "Custom enclosures, prototypes and fixtures printed in PLA, PETG, ABS and more.",
    icon: "tools",
  },
  {
    name: "Component Sourcing",
    href: "/component-sourcing",
    image: "/images/card-sourcing.webp",
    position: "30% 50%",
    group: "supply",
    text: "Active and passive components sourced to the MPNs on your BOM. No minimum order.",
    icon: "connector",
  },
  {
    name: "ESD Products",
    href: "/esd-products",
    image: "/images/esd-gloves.jpg",
    position: "50% 50%",
    group: "supply",
    text: "Footwear, aprons, gloves, wrist straps, bins and trays for ESD-protected areas.",
    icon: "strap",
  },
  {
    name: "Industrial Consumables",
    href: "/industrial-consumables",
    image: "/images/solder-paste.jpg",
    position: "50% 12%",
    group: "supply",
    text: "Solder wire and solder paste in lead-free and leaded alloys.",
    icon: "bag",
  },
];

/** True for /services and any individual service page. */
export function isServicePath(pathname: string) {
  const p = pathname.replace(/\/$/, "");
  return p === "/services" || services.some((s) => p === s.href);
}
