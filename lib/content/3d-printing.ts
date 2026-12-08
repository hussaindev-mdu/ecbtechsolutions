import type { Feature, FaqItem, Step } from "@/components/ui/Sections";

/**
 * Content for /3d-printing.
 * CHECK BEFORE LAUNCH: confirm materials, build volume and lead times with the client.
 */

export const printServices: Feature[] = [
  {
    icon: "bin",
    title: "Custom PCB enclosures",
    text: "Housings designed around your board: mounting bosses, vents, connector and button cut-outs, snap-fit or screw lids.",
    bullets: ["Wall-mount and DIN-style boxes", "Cut-outs for USB, RJ45, DC jacks", "Matched to your PCB outline"],
  },
  {
    icon: "chip",
    title: "Rapid prototypes",
    text: "Test form and fit in days, not weeks, before you commit to injection-mould tooling.",
    bullets: ["Concept and fit-check models", "Quick design iterations", "Single parts or small batches"],
  },
  {
    icon: "tools",
    title: "Jigs & fixtures",
    text: "Custom fixtures for assembly, testing and programming that speed up your production line.",
    bullets: ["Test and programming jigs", "Assembly and soldering fixtures", "Cable and part holders"],
  },
  {
    icon: "partner",
    title: "Board + enclosure, turnkey",
    text: "We assemble your PCB and print its enclosure, then deliver a finished, fitted product.",
    bullets: ["One order, one supplier", "Fit checked before dispatch", "Ideal for small production runs"],
  },
];

export const printMaterials: Feature[] = [
  { tag: "PLA", title: "PLA", text: "Crisp detail and a clean finish. Best for prototypes, display models and indoor enclosures." },
  { tag: "PETG", title: "PETG", text: "Tough and slightly flexible, with good moisture and chemical resistance for functional parts." },
  { tag: "ABS / ASA", title: "ABS & ASA", text: "Heat-resistant and durable. ASA adds UV resistance for enclosures used outdoors." },
  { tag: "TPU", title: "TPU (flexible)", text: "Rubber-like parts: gaskets, grommets, bumpers and protective sleeves." },
];

export const printFeatures: Feature[] = [
  { icon: "led", title: "Multi-colour printing", text: "Up to four colours or materials in one print, for logos, labels and colour-coded parts." },
  { icon: "check", title: "Any colour you need", text: "White, black, grey, transparent and bright colours, matched to your brand where possible." },
  { icon: "clock", title: "Fast turnaround", text: "Most small parts and enclosures are printed and shipped within a few working days." },
  { icon: "partner", title: "No minimum order", text: "One part or a production batch, at the same quality." },
];

export const printProcess: Step[] = [
  { title: "Send your design", text: "STEP, STL or 3MF files, or your PCB outline and a sketch if you need the enclosure designed.", time: "Day 0" },
  { title: "Review & quote", text: "We check printability, suggest the right material and send a quotation.", time: "Within 24 hrs" },
  { title: "Print", text: "Parts are printed on our multi-material 3D printers in the material and colour you choose." },
  { title: "Finish & check", text: "Supports removed, edges cleaned and fit checked, with your PCB where we built it." },
  { title: "Dispatch", text: "Packed safely and shipped, or delivered together with your assembled boards." },
];

export const printFaq: FaqItem[] = [
  {
    q: "Which file formats do you accept?",
    a: "STEP, STL and 3MF. Zip them with any drawings and upload them in the contact form. If you only have the PCB, send its outline and we can design the enclosure for you.",
  },
  {
    q: "Can you design the enclosure for my board?",
    a: "Yes. Send your PCB outline (Gerber or DXF) and connector positions, and we design an enclosure with the right cut-outs and mounting points.",
  },
  {
    q: "Is there a minimum order?",
    a: "No. We print single prototypes and small production batches.",
  },
  {
    q: "When should I use 3D printing instead of injection moulding?",
    a: "For prototypes and runs of up to a few hundred parts, 3D printing needs no tooling, so it is faster and cheaper. For large volumes, moulding becomes more economical.",
  },
  {
    q: "Can you print enclosures for outdoor use?",
    a: "Yes. ASA is UV- and heat-resistant, and PETG resists moisture. We recommend the material when we quote.",
  },
];
