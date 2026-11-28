import { ogSize, renderOg } from "@/lib/og";

export const alt = "The SMT PCB assembly line at EMS Solutions India, Coimbatore";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ image: "line", label: "Our SMT process", title: "From bare board to finished product." });
}
