import type { Feature } from "@/components/ui/Sections";

/** Content for /pcb-design. CHECK BEFORE LAUNCH: keep only the design services you offer. */
export const designServices: Feature[] = [
  {
    icon: "file",
    title: "Schematic design",
    text: "We turn your requirements, block diagrams or reference designs into a clean, reviewed schematic.",
  },
  {
    icon: "chip",
    title: "PCB layout",
    text: "Single- to multi-layer layouts with careful placement and routing, ready for fabrication.",
  },
  {
    icon: "inspect",
    title: "DFM & DFA review",
    text: "Your existing design checked for manufacturability and assembly before it goes to production.",
  },
  {
    icon: "partner",
    title: "Design to finished boards",
    text: "Parts chosen for availability, then sourced and assembled on our own SMT line. One partner from idea to board.",
  },
];
