import type { Feature, FaqItem, Step } from "@/components/ui/Sections";

/**
 * Content for /component-sourcing. Edit freely.
 * CHECK BEFORE LAUNCH: keep only the sourcing types and documents you actually provide.
 */

export const sourcingTypes: Feature[] = [
  {
    icon: "chip",
    title: "Active components",
    text: "The parts that make your board think, switch and regulate.",
    bullets: [
      "Microcontrollers, processors and memory",
      "Power management ICs and regulators",
      "MOSFETs, transistors and diodes",
      "Interface, analog and RF ICs",
    ],
  },
  {
    icon: "passives",
    title: "Passive components",
    text: "High-volume parts in the values, tolerances and packages your BOM calls for.",
    bullets: [
      "Resistors and resistor networks",
      "MLCC, electrolytic, tantalum and film capacitors",
      "Inductors, ferrites and magnetics",
      "Crystals and oscillators",
    ],
  },
  {
    icon: "connector",
    title: "Electromechanical",
    text: "The parts that connect, switch and show what your product is doing.",
    bullets: ["Connectors, headers and terminal blocks", "Switches and relays", "LEDs and displays", "Sensors"],
  },
  {
    icon: "file",
    title: "Exactly as per your BOM",
    text: "We source the manufacturer part number (MPN) listed on your BOM for every line.",
    bullets: ["Sourced by manufacturer part number", "Alternates only with your approval", "Any quantity, no minimum order"],
  },
];

export const sourcingProcess: Step[] = [
  { title: "Send your BOM", text: "Excel or CSV with manufacturer part numbers and quantities.", time: "Day 0" },
  {
    title: "Availability check",
    text: "We check stock and lead times for every line and flag risks, with alternates where needed.",
  },
  { title: "Quotation", text: "A line-by-line quotation with prices and lead times.", time: "Within 24 hrs" },
  { title: "Procure", text: "Parts are purchased from our supplier network in China, to the MPNs on your BOM." },
  {
    title: "Kit & deliver",
    text: "Delivered to you, kitted by line, or sent straight to our SMT line for assembly.",
  },
];

export const sourcingQuality: Feature[] = [
  {
    icon: "check",
    title: "Exactly as per your BOM",
    text: "Every line is sourced to the manufacturer part number on your BOM.",
  },
  {
    icon: "partner",
    title: "No minimum order",
    text: "From a few parts for a prototype to full production quantities.",
  },
  {
    icon: "bag",
    title: "ESD-safe handling",
    text: "Sensitive parts are kept in ESD-safe packaging until they are used.",
  },
  {
    icon: "clock",
    title: "Quotation within 24 hours",
    text: "Send your BOM and receive a line-by-line quotation within 24 hours.",
  },
];

export const engagementModels: Feature[] = [
  {
    tag: "Sourcing only",
    title: "Components delivered to you",
    text: "We source your BOM and deliver the parts to your facility or your assembly partner.",
  },
  {
    tag: "Turnkey",
    title: "Sourcing + PCB assembly",
    text: "We source the parts and assemble the boards on our own line. One order, one schedule.",
  },
  {
    tag: "Hybrid",
    title: "Consigned + sourced",
    text: "You supply the parts you already hold, and we source the rest and build.",
  },
];

export const quoteChecklist: string[] = [
  "BOM in Excel or CSV, with manufacturer part numbers",
  "Quantity per line, or the number of boards to build",
  "Target delivery date",
  "Approved alternates, if any",
  "Brand or date-code preferences",
  "Application, e.g. automotive, medical or industrial",
];

export const sourcingFaq: FaqItem[] = [
  {
    q: "Do you sell components without PCB assembly?",
    a: "Yes. You can buy components on their own, or combine sourcing with assembly on our SMT line.",
  },
  {
    q: "Is there a minimum order quantity?",
    a: "No. We quote anything from small prototype quantities to bulk production volumes.",
  },
  {
    q: "How quickly will I get a quotation?",
    a: "Within 24 hours of receiving your BOM.",
  },
  {
    q: "Which components can you source?",
    a: "Active and passive components, sourced to the manufacturer part numbers (MPN) on your BOM.",
  },
  {
    q: "Where do you source components from?",
    a: "Our active and passive components are sourced through our supplier network in China.",
  },
  {
    q: "What if a part is out of stock or discontinued?",
    a: "We flag it in the quotation and can suggest form-fit-function alternates for your approval.",
  },
  {
    q: "Can you send the parts straight to assembly?",
    a: "Yes. With our turnkey option the parts go straight to our SMT line and you receive finished, inspected boards.",
  },
];

/* ------------------------------------------------------------------ */
/* Added from the client-approved reference content (cecapcb.com).     */
/* CHECK BEFORE LAUNCH: confirm which documents we really provide.     */
/* ------------------------------------------------------------------ */

export const sourcingSnapshot = [
  { value: "No MOQ", label: "Single-piece and partial-reel orders" },
  { value: "24 hrs", label: "Line-by-line BOM quotation" },
  { value: "100%", label: "Sourced to the MPN on your BOM" },
  { value: "All", label: "Active, passive and electromechanical" },
];

export const sourcingNetwork: Feature[] = [
  {
    icon: "partner",
    title: "Supplier network in China",
    text: "Our established supplier network for active and passive parts, purchased to the exact MPN on your BOM.",
  },
  {
    icon: "pin",
    title: "India local channels",
    text: "Parts that are faster or more economical to buy locally are sourced in India, saving duty and freight.",
  },
  {
    icon: "chip",
    title: "Obsolete & hard-to-find",
    text: "End-of-life, NRND and allocated parts tracked down for legacy products, with extra inspection before use.",
  },
  {
    icon: "connector",
    title: "Consigned + sourced kits",
    text: "Send the parts you already hold; we source the rest and combine everything into one kit for assembly.",
  },
];

export const sourcingTraceability: Feature[] = [
  {
    icon: "file",
    title: "Lot & date codes",
    text: "Lot and date codes are recorded per line, so every build can be traced back to its parts.",
  },
  {
    icon: "inspect",
    title: "Incoming inspection",
    text: "Markings, packaging and date codes are checked against your request before parts are accepted.",
  },
  {
    icon: "check",
    title: "RoHS / REACH declarations",
    text: "Compliance declarations per line item on request, for export and regulated industries.",
  },
  {
    icon: "bag",
    title: "ESD & moisture-safe storage",
    text: "Sensitive parts stay in ESD-safe, moisture-barrier packaging until they are used.",
  },
];

export const sourcingIndustries: Feature[] = [
  { tag: "R&D", title: "Prototype teams", text: "Small quantities without distributor minimums: single pieces and partial reels." },
  { tag: "OEM", title: "Legacy products", text: "Products 10–15 years in production, kept running when parts go end-of-life." },
  { tag: "Industrial", title: "Industrial automation", text: "Replacement parts for controller families that are still in service." },
  { tag: "Contract manufacturers", title: "Other assemblers", text: "Hard-to-source lines on your customers' BOMs, delivered to your facility." },
];

export const sourcingFaqExtra: FaqItem[] = [
  {
    q: "Can you find obsolete or end-of-life parts?",
    a: "Yes. We search for EOL, NRND and allocated parts and inspect them before use. Where a part cannot be found, we propose qualified alternates or a last-time buy.",
  },
  {
    q: "Can you reduce my BOM cost?",
    a: "Yes. We compare suppliers and suggest approved alternates that cut cost without changing how the board works. You approve every change.",
  },
  {
    q: "How long does sourcing take?",
    a: "Parts in stock usually arrive the same week. Allocated parts follow the manufacturer's lead time, and obsolete parts typically take 1–4 weeks depending on rarity.",
  },
  {
    q: "Are quotes in INR?",
    a: "Yes. Prices are in INR, with GST added at the applicable rate. Freight and duty are charged at actuals.",
  },
];
