import type { Feature, FaqItem, Step } from "@/components/ui/Sections";

/**
 * Content for /pcb-assembly. Edit freely.
 * CHECK BEFORE LAUNCH: remove any service, package type or process you do not actually offer.
 */

export const assemblyServices: Feature[] = [
  {
    icon: "chip",
    title: "SMT assembly",
    text: "Automated surface-mount assembly on our own line: stencil printing, solder paste inspection, high-speed placement and reflow.",
    bullets: ["Fine-pitch ICs, QFN and BGA packages", "Single- and double-sided boards", "Lead-free (RoHS) process"],
  },
  {
    icon: "connector",
    title: "Through-hole assembly",
    text: "Soldering for connectors, power parts and components that need extra mechanical strength.",
    bullets: ["Connectors, transformers, large capacitors", "Hand and wave/selective soldering", "Workmanship to IPC-A-610"],
  },
  {
    icon: "passives",
    title: "Mixed-technology boards",
    text: "SMT and through-hole parts on the same board, built in one flow with one inspection plan.",
    bullets: ["SMT first, then through-hole", "One schedule, one point of contact", "Inspection at each stage"],
  },
  {
    icon: "clock",
    title: "Prototype assembly",
    text: "No minimum order. Build a few boards to prove your design before committing to production.",
    bullets: ["From a single board", "DFM feedback before the build", "Same process as production"],
  },
  {
    icon: "inspect",
    title: "Volume production",
    text: "Scale from pilot batches to mass volume production on the same line, with the same process and checks.",
    bullets: ["Pilot to mass volume", "Consistent, repeatable process", "Scheduled repeat orders"],
  },
  {
    icon: "partner",
    title: "Turnkey with component sourcing",
    text: "We procure every part on your BOM and assemble the boards, so you manage one order instead of many.",
    bullets: ["Full BOM procurement", "Customer-supplied parts accepted", "Mixed sourced + consigned kits"],
  },
];

export const assemblyProcess: Step[] = [
  {
    title: "Send Gerber & BOM",
    text: "Share your Gerber files, BOM and pick-and-place data. We review them for manufacturability.",
    time: "Day 0",
  },
  {
    title: "Quotation",
    text: "A detailed quotation covering components, assembly and inspection.",
    time: "Within 24 hrs",
  },
  {
    title: "Component procurement",
    text: "We source the full BOM, or combine the parts you supply with the ones we procure.",
  },
  {
    title: "SMT & through-hole assembly",
    text: "Paste printing, SPI, placement, reflow and through-hole soldering on our line in Coimbatore.",
  },
  {
    title: "Inspection & dispatch",
    text: "AOI and visual inspection to IPC-A-610, then ESD-safe packing and dispatch.",
  },
];

export const assemblyQuality: Feature[] = [
  {
    icon: "inspect",
    title: "Solder paste inspection",
    text: "Every paste deposit is checked before placement, so print defects are caught before they become solder defects.",
  },
  {
    icon: "check",
    title: "Automated optical inspection",
    text: "AOI after reflow checks placement, polarity and solder joints on every board.",
  },
  {
    icon: "strap",
    title: "ESD-protected handling",
    text: "ESD-safe workstations, grounding and packaging throughout the build, using the same ESD products we supply.",
  },
  {
    icon: "file",
    title: "IPC-A-610 workmanship",
    text: "Boards are built and inspected to IPC-A-610 acceptability criteria. Inspection records are available on request.",
  },
];

export const assemblyIndustries: Feature[] = [
  {
    tag: "IATF 16949",
    title: "Automotive",
    text: "Control units, lighting, sensors and EV electronics built under an automotive quality system.",
  },
  {
    tag: "ISO 13485",
    title: "Medical devices",
    text: "Assemblies for diagnostic, monitoring and patient-care equipment, with the traceability medical work needs.",
  },
  {
    tag: "AS9100D",
    title: "Aerospace",
    text: "High-reliability boards built under an aerospace quality management system.",
  },
  {
    tag: "Industrial & IoT",
    title: "Industrial automation & IoT",
    text: "Controllers, drives, power electronics and connected devices that run reliably in the field.",
  },
  {
    tag: "Consumer",
    title: "Consumer electronics",
    text: "From first prototypes to volume production for consumer and smart-home products.",
  },
  {
    tag: "Telecom",
    title: "Telecom & networking",
    text: "Interface, communication and networking boards assembled and inspected to IPC-A-610.",
  },
];

export const assemblyFaq: FaqItem[] = [
  {
    q: "What files do I need to send for a PCB assembly quote?",
    a: "Gerber files, a BOM with manufacturer part numbers, and the pick-and-place (centroid) file. An assembly drawing, the quantity and your target delivery date help us quote accurately.",
  },
  {
    q: "Is there a minimum order quantity?",
    a: "No. We build anything from a single prototype board to mass volume production.",
  },
  {
    q: "How quickly will I get a quotation?",
    a: "Within 24 hours of receiving complete files.",
  },
  {
    q: "Can you source the components for my board?",
    a: "Yes. We can procure the full BOM (turnkey), build with parts you supply (consigned), or combine both.",
  },
  {
    q: "Which quality standards do you follow?",
    a: "Assembly and inspection follow IPC-A-610. Our quality system is certified to ISO 9001:2015, IATF 16949:2016, ISO 13485 and AS9100D.",
  },
  {
    q: "Do you inspect every board?",
    a: "Yes. Solder paste inspection before placement and automated optical inspection after reflow are part of our standard process.",
  },
  {
    q: "Can you assemble double-sided and mixed-technology boards?",
    a: "Yes. We assemble single- and double-sided boards, and boards that combine SMT and through-hole parts.",
  },
  {
    q: "How do you protect boards from ESD?",
    a: "Boards are handled in an ESD-protected area with grounded workstations, and packed in ESD-safe packaging for dispatch.",
  },
];
