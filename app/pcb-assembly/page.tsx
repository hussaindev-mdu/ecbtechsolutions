import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Certifications } from "@/components/home/Certifications";
import { SpecTabs } from "@/components/pcb/SpecTabs";
import { Turnaround } from "@/components/pcb/Turnaround";
import { ProcessButton } from "@/components/process/ProcessTrigger";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Faq, FeatureCards, ProcessSteps } from "@/components/ui/Sections";
import {
  assemblyFaq,
  assemblyIndustries,
  assemblyProcess,
  assemblyQuality,
  assemblyServices,
  assemblySpecs,
  valueAdded,
} from "@/lib/content/pcb-assembly";

export const metadata: Metadata = {
  title: "PCB Assembly in Coimbatore | SMT & Through-Hole | EMS Solutions India",
  description:
    "PCB assembly in Coimbatore: SMT, through-hole and mixed-technology assembly from prototype to mass production. No MOQ, component sourcing, SPI and AOI inspection, quotes within 24 hours.",
  alternates: { canonical: "/pcb-assembly" },
  openGraph: {
    title: "PCB Assembly in Coimbatore | EMS Solutions India",
    description: "SMT PCB assembly from prototype to mass production. No MOQ, quotes within 24 hours.",
    url: "/pcb-assembly",
  },
};

export default function PcbAssemblyPage() {
  return (
    <>
      <PageHeader
        label="PCB assembly services"
        title="PCB assembly, from prototype to mass production."
        intro="SMT, through-hole and mixed-technology assembly on our own line in Coimbatore. No minimum order, components sourced for you, and a quotation within 24 hours."
        enquiry="PCB Assembly"
        cta="Upload your Gerber & BOM"
        stats={[
          { value: "01005", label: "Smallest component placed" },
          { value: "±0.05 mm", label: "Placement accuracy" },
          { value: "24–48 h", label: "Express prototype turnaround" },
          { value: "No MOQ", label: "From 1 board to volume" },
        ]}
      >
        <ProcessButton>See our process</ProcessButton>
      </PageHeader>

      <FeatureCards
        id="services"
        label="Assembly services"
        title="Every kind of board, one line."
        intro="Choose the service that fits your project, or combine them. Every order gets the same process and inspection."
        items={assemblyServices}
      />

      <Turnaround />

      <ProcessSteps
        id="process"
        label="How it works"
        title="From files to finished boards."
        intro="A clear, six-step process with one point of contact from quotation to dispatch."
        steps={assemblyProcess}
        tinted
        aside={
          <QuoteLink enquiry="PCB Assembly" icon="arrowRight">
            Start your project
          </QuoteLink>
        }
      />

      <FeatureCards
        id="quality"
        label="Quality & ESD protection"
        title="Inspected at every stage."
        intro="Defects are caught where they start, and boards are protected from static from the first part to the final pack."
        items={assemblyQuality}
        columns={4}
      />

      <SpecTabs specs={assemblySpecs} />

      <FeatureCards
        id="value-added"
        label="Value-added services"
        title="More than a bare assembled board."
        intro="Finish the job in one place: coating, thermal parts, box build and test."
        items={valueAdded}
        columns={4}
        tinted
      />

      <FeatureCards
        id="industries"
        label="Industries"
        title="Built for regulated, high-reliability work."
        intro="Our certifications cover the industries with the strictest quality requirements."
        items={assemblyIndustries}
        aside={
          <QuoteLink enquiry="PCB Assembly" variant="secondary" icon="arrowRight">
            Discuss your requirements
          </QuoteLink>
        }
      />

      <Certifications />
      <Faq id="pcb-faq" title="PCB assembly questions, answered." items={assemblyFaq} />
      <ContactSection defaultEnquiry="PCB Assembly" />
    </>
  );
}
