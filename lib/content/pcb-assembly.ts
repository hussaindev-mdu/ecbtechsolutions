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
    title: "Upload & review",
    text: "Send Gerber, BOM and pick-and-place files. We check them for manufacturability and confirm every part on the BOM.",
    time: "Day 0",
  },
  {
    title: "Quotation",
    text: "A detailed quotation covering components, assembly, inspection and delivery date.",
    time: "Within 24 hrs",
  },
  {
    title: "Component sourcing",
    text: "Parts sourced to the MPNs on your BOM. Date and lot codes checked, moisture-sensitive parts tracked, ESD-sensitive parts identified.",
  },
  {
    title: "SMT & through-hole build",
    text: "Paste printing, 3D SPI, placement, profiled reflow, then AOI, before through-hole soldering.",
  },
  {
    title: "Inspection & test",
    text: "100% AOI, X-ray for BGA and QFN where needed, functional test on request, and a final quality sign-off.",
  },
  {
    title: "Pack & dispatch",
    text: "ESD-safe packaging, moisture-barrier bags for sensitive assemblies, tracking and the quality report.",
  },
];

export const assemblyQuality: Feature[] = [
  {
    icon: "inspect",
    title: "3D solder paste inspection",
    text: "Every paste deposit is measured before placement, so print defects never turn into solder defects.",
  },
  {
    icon: "check",
    title: "Pre- and post-reflow AOI",
    text: "Automated optical inspection checks placement, polarity and every solder joint on 100% of boards.",
  },
  {
    icon: "sensor",
    title: "X-ray for hidden joints",
    text: "BGA, QFN and other bottom-terminated parts are verified with X-ray, where AOI cannot see.",
  },
  {
    icon: "strap",
    title: "ESD-protected facility",
    text: "ESD-safe flooring, grounded workstations, ionisation and controlled humidity throughout the build.",
  },
  {
    icon: "file",
    title: "IPC-A-610 Class 2 / 3",
    text: "Built and inspected to IPC-A-610. Every order includes a quality report; photos and CoCs on request.",
  },
  {
    icon: "clock",
    title: "Full traceability",
    text: "Lot and date codes recorded for every build, ready for automotive, medical and aerospace audits.",
  },
  {
    icon: "partner",
    title: "Free DFM feedback",
    text: "Engineers review your design before the build and flag anything that could cost yield or time.",
  },
  {
    icon: "bag",
    title: "MSL control",
    text: "Moisture-sensitive parts are tracked, stored dry and baked when needed before reflow.",
  },
];

export const assemblyIndustries: Feature[] = [
  {
    tag: "IATF 16949",
    title: "Automotive",
    text: "ECUs, sensor modules, lighting and EV electronics, with automotive-grade parts and 100% traceability.",
    bullets: ["ECU and sensor modules", "Infotainment and lighting", "Temperature-cycling ready builds"],
  },
  {
    tag: "ISO 13485",
    title: "Medical devices",
    text: "Diagnostic, monitoring and wearable devices built to IPC Class 3 with full documentation.",
    bullets: ["Patient monitors", "Diagnostic equipment", "Wearable health devices"],
  },
  {
    tag: "AS9100D",
    title: "Aerospace & defence",
    text: "Mission-critical boards with X-ray inspection, lot traceability and counterfeit prevention.",
    bullets: ["Avionics", "Navigation equipment", "Defence electronics"],
  },
  {
    tag: "Industrial & IoT",
    title: "Industrial automation & IoT",
    text: "Controllers, gateways and wireless modules, with conformal coating for the field.",
    bullets: ["Industrial controllers", "Smart sensors and gateways", "Wireless modules"],
  },
  {
    tag: "Consumer",
    title: "Consumer electronics",
    text: "Cost-optimised, scalable builds with a clean finish for products people hold.",
    bullets: ["Wearables", "Smart-home devices", "Audio products"],
  },
  {
    tag: "Power",
    title: "Power electronics",
    text: "Heavy, high-current and through-hole-rich boards with thermal management.",
    bullets: ["Chargers and drives", "Power supplies", "Battery management"],
  },
];

export const assemblyFaq: FaqItem[] = [
  {
    q: "How fast can you assemble my boards?",
    a: "Express 24–48 hours, standard 3–5 working days, or economy 7–10 working days. Times start once files are approved and parts are in hand.",
  },
  {
    q: "What is the smallest component you can place?",
    a: "Down to 01005 (0.4 × 0.2 mm), fine pitch down to 0.3 mm, and BGAs down to 0.4 mm pitch, with ±0.05 mm placement accuracy.",
  },
  {
    q: "Can you assemble flex and rigid-flex boards?",
    a: "Yes, using dedicated fixtures and extra handling care.",
  },
  {
    q: "What do I get with every order?",
    a: "A quality report with AOI results and first-article inspection data. Photos, measurements and certificates of conformance are available on request.",
  },
  {
    q: "What if a component is short or out of stock?",
    a: "We flag it straight away and propose form-fit-function alternates for your approval. Nothing is substituted without your sign-off.",
  },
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

/* ------------------------------------------------------------------ */
/* Added from the client-approved reference content (cecapcb.com).     */
/* CHECK BEFORE LAUNCH: confirm every value matches our own line.      */
/* ------------------------------------------------------------------ */

export interface SpecTable {
  title: string;
  intro: string;
  rows: [string, string][];
}

export const assemblySpecs: SpecTable[] = [
  {
    title: "SMT assembly",
    intro: "High-speed surface-mount placement, single or double sided.",
    rows: [
      ["Smallest component", "01005 (0.4 × 0.2 mm)"],
      ["Maximum board size", "510 × 460 mm"],
      ["Placement accuracy", "±0.05 mm"],
      ["Fine pitch", "Down to 0.3 mm"],
      ["Package types", "Chip, QFP, QFN, BGA, CSP, PoP"],
      ["Solder process", "Lead-free (RoHS) and leaded"],
    ],
  },
  {
    title: "Through-hole assembly",
    intro: "For connectors, power parts and anything that needs mechanical strength.",
    rows: [
      ["Soldering", "Wave, selective and hand soldering"],
      ["Component types", "DIP, connectors, transformers"],
      ["Special handling", "High-power and heavy components"],
      ["Workmanship", "IPC-A-610, Class 2 or Class 3"],
    ],
  },
  {
    title: "BGA & advanced packages",
    intro: "Hidden-joint packages placed, inspected and reworked in house.",
    rows: [
      ["BGA pitch", "0.4 mm minimum"],
      ["Ball count", "Up to 2,500 balls"],
      ["Inspection", "X-ray verification of hidden joints"],
      ["Rework", "BGA rework station"],
      ["Other", "Underfill, package-on-package"],
    ],
  },
  {
    title: "Prototype assembly",
    intro: "Prove your design before you commit to production.",
    rows: [
      ["Minimum quantity", "1 board"],
      ["Fastest turnaround", "24–48 hours (express)"],
      ["DFM feedback", "Included before every build"],
      ["Changes", "Design changes between builds supported"],
      ["Documentation", "Assembly and inspection report"],
    ],
  },
];

export const turnaroundTiers = [
  { name: "Express", time: "24–48 hours", text: "Priority production slot for urgent prototypes, with a dedicated engineer." },
  { name: "Standard", time: "3–5 working days", text: "Our most-chosen option for prototypes and small batches.", featured: true },
  { name: "Economy", time: "7–10 working days", text: "Flexible scheduling when cost matters more than speed." },
];

export const volumeBands = [
  { qty: "1–10", label: "Prototype" },
  { qty: "11–50", label: "Small batch" },
  { qty: "51–500", label: "Pilot production" },
  { qty: "500+", label: "Volume production" },
];

export const valueAdded: Feature[] = [
  { icon: "garment", title: "Conformal coating", text: "Protection against moisture, dust and chemicals for boards in harsh environments." },
  { icon: "power", title: "Thermal management", text: "Heat-sink attachment and thermal interface materials for power assemblies." },
  { icon: "tools", title: "Box build & mechanical", text: "Enclosures, cables, harnesses and final product assembly." },
  { icon: "inspect", title: "Functional testing", text: "Functional test (FCT) to your test plan, with flying-probe and ICT on request." },
];
