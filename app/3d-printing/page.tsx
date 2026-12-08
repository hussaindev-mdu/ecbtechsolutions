import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Faq, FeatureCards, ProcessSteps } from "@/components/ui/Sections";
import { asset } from "@/lib/base-path";
import { printFaq, printFeatures, printMaterials, printProcess, printServices } from "@/lib/content/3d-printing";

export const metadata: Metadata = {
  title: "3D Printing in Coimbatore | Custom PCB Enclosures & Prototypes | EMS Solutions India",
  description:
    "3D printing in Coimbatore: custom PCB enclosures, rapid prototypes, jigs and fixtures in PLA, PETG, ABS, ASA and TPU. Multi-colour printing, no minimum order, quotes within 24 hours.",
  alternates: { canonical: "/3d-printing" },
  openGraph: {
    title: "3D Printing | EMS Solutions India",
    description: "Custom PCB enclosures, prototypes and fixtures. No minimum order.",
    url: "/3d-printing",
  },
};

export default function ThreeDPrintingPage() {
  return (
    <>
      <PageHeader
        label="3D printing"
        title="Enclosures and prototypes, printed to fit."
        intro="Custom PCB enclosures, rapid prototypes and production fixtures, printed on multi-material 3D printers. Pair it with PCB assembly and receive a finished, fitted product."
        enquiry="3D Printing"
        cta="Send your design files"
        media={
          <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-hairline shadow-[0_30px_80px_-30px_var(--shadow-brand)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static image, served as-is */}
            <img
              src={asset("/images/3d-printing.webp")}
              alt="Multi-material 3D printer printing a white enclosure, with filament spools and finished enclosures in clear, black, white, yellow and green, one holding a PCB"
              width={1254}
              height={1254}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        }
        stats={[
          { value: "4", label: "Colours or materials in one print" },
          { value: "5+", label: "Engineering materials" },
          { value: "24 hrs", label: "Quotation turnaround" },
          { value: "No MOQ", label: "One part to a production batch" },
        ]}
      />

      <FeatureCards
        id="print-services"
        label="What we print"
        title="Built around your electronics."
        intro="We build the boards, so we design and print enclosures that actually fit them."
        items={printServices}
        columns={4}
      />

      <FeatureCards
        id="print-materials"
        label="Materials"
        title="The right material for the job."
        intro="Not sure which to choose? Tell us where the part will be used and we will recommend one."
        items={printMaterials}
        columns={4}
        tinted
      />

      <FeatureCards id="print-features" label="Why print with us" title="Fast, flexible, finished." items={printFeatures} columns={4} />

      <ProcessSteps
        id="print-process"
        label="How it works"
        title="From file to finished part."
        steps={printProcess}
        tinted
        aside={
          <QuoteLink enquiry="3D Printing" icon="arrowRight">
            Start your print
          </QuoteLink>
        }
      />

      <Faq id="print-faq" title="3D printing questions, answered." items={printFaq} />
      <ContactSection defaultEnquiry="3D Printing" />
    </>
  );
}
