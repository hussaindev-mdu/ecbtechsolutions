import type { Feature, Step } from "@/components/ui/Sections";

/**
 * Content for /pcb-fabrication. Edit freely.
 * CHECK BEFORE LAUNCH: keep only the board types, layer counts, materials and finishes you offer,
 * and don't describe fabrication as in-house unless it is.
 */

export const boardTypes: Feature[] = [
  {
    icon: "chip",
    title: "Single- & double-sided PCBs",
    text: "The workhorse boards for power, control and consumer products, from prototypes to production quantities.",
  },
  {
    icon: "passives",
    title: "Multilayer PCBs",
    text: "Multilayer stack-ups for dense, high-speed and mixed-signal designs.",
  },
  {
    icon: "power",
    title: "Metal-core (aluminium) PCBs",
    text: "Boards that spread heat for LED lighting and power electronics.",
  },
  {
    icon: "partner",
    title: "Fabrication + assembly",
    text: "Bare boards built to your Gerbers, then assembled on our SMT line. One order from bare board to finished product.",
  },
];

/** Matches the 9 steps in the fabrication image. */
export const fabProcess: Step[] = [
  { title: "Base laminate", text: "Copper-clad FR-4 (or the material your design calls for) is cut to panel size." },
  { title: "Drilling", text: "CNC drilling makes the holes for vias and through-hole parts." },
  { title: "Desmear", text: "Resin residue is cleaned from the hole walls so plating bonds reliably." },
  { title: "Electroless copper", text: "A thin copper layer is deposited on the hole walls to make them conductive." },
  { title: "Copper plating", text: "Copper is built up on the surface and in the holes to the specified thickness." },
  { title: "Etching", text: "Unwanted copper is etched away, leaving your traces and pads." },
  { title: "Solder mask", text: "A protective mask covers the copper, leaving only the pads exposed." },
  { title: "Silkscreen", text: "Reference designators, logos and markings are printed on the board." },
  { title: "Finished PCB", text: "Surface finish, electrical test and inspection, then packed for assembly or dispatch." },
];

export const fabOptions: Feature[] = [
  {
    tag: "Materials",
    title: "Base materials",
    text: "Choose the laminate that suits your design and operating conditions.",
    bullets: ["FR-4 (standard and high-Tg)", "Aluminium / metal-core", "Other materials on request"],
  },
  {
    tag: "Surface finish",
    title: "Surface finishes",
    text: "Pick the finish that suits your parts, assembly process and shelf life.",
    bullets: ["HASL and lead-free HASL", "ENIG", "OSP"],
  },
  {
    tag: "Appearance",
    title: "Solder mask & silkscreen",
    text: "Standard green or the colour your product needs, with clear, legible markings.",
    bullets: ["Green, black, blue, red, white", "White or black silkscreen", "Panelization for assembly"],
  },
];
