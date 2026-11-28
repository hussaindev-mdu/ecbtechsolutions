import { ogSize, renderOg } from "@/lib/og";

export const alt = "EMS Solutions India: PCB assembly, electronic components and ESD products in Coimbatore";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ image: "pcb", label: "PCB Assembly · Components · ESD", title: "Electronics manufacturing under one roof." });
}
