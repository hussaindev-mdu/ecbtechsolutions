import type { Metadata } from "next";
import { Capabilities } from "@/components/process/Capabilities";
import { ExplodedView } from "@/components/process/ExplodedView";
import { LineSequence } from "@/components/process/LineSequence";
import { ProcessCta } from "@/components/process/ProcessCta";
import { ProcessIntro } from "@/components/process/ProcessIntro";
import { StaticProcess } from "@/components/process/StaticProcess";

export const metadata: Metadata = {
  title: "Our SMT PCB Assembly Process | EMS Solutions India, Coimbatore",
  description:
    "SMT assembly in Coimbatore, step by step: solder paste printing, 3D SPI, high-speed pick and place, reflow soldering and AOI inspection. PCB assembly from prototype to production.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "Our SMT PCB Assembly Process | EMS Solutions India, Coimbatore",
    description: "Follow a board through our SMT assembly line in Coimbatore, from bare board to finished product.",
    url: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <ProcessIntro />
      <LineSequence />
      <StaticProcess />
      <ExplodedView />
      <Capabilities />
      <ProcessCta />
    </>
  );
}
