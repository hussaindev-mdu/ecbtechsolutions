import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Capabilities } from "@/components/pcb/Capabilities";
import { ExplodedView } from "@/components/pcb/ExplodedView";
import { Services } from "@/components/pcb/Services";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "PCB Assembly in Coimbatore | SMT Assembly | EMS Solutions India",
  description:
    "PCB assembly in Coimbatore on our own SMT line: prototypes to production runs, SMT and through-hole assembly, component sourcing, SPI and AOI inspection. Send your Gerber and BOM for a quote.",
  alternates: { canonical: "/pcb-assembly" },
  openGraph: {
    title: "PCB Assembly in Coimbatore | EMS Solutions India",
    description: "SMT PCB assembly from prototypes to production, on our own line in Coimbatore.",
    url: "/pcb-assembly",
  },
};

export default function PcbAssemblyPage() {
  return (
    <>
      <PageHeader
        label="Electronics manufacturing services"
        title="PCB assembly in Coimbatore."
        intro="SMT assembly on our own line, from first prototypes to repeat production runs, with inspection at every stage."
        enquiry="PCB Assembly"
        cta="Upload your Gerber & BOM"
      >
        <ButtonLink href="/#process" variant="secondary">
          See our process
        </ButtonLink>
      </PageHeader>
      <Services />
      <ExplodedView />
      <Capabilities />
      <ContactSection defaultEnquiry="PCB Assembly" />
    </>
  );
}
