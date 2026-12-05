import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureCards, ProcessSteps } from "@/components/ui/Sections";
import { asset } from "@/lib/base-path";
import { boardTypes, fabOptions, fabProcess } from "@/lib/content/pcb-fabrication";

export const metadata: Metadata = {
  title: "PCB Fabrication in Coimbatore | Bare Board Manufacturing | EMS Solutions India",
  description:
    "PCB fabrication from Coimbatore: single-sided, double-sided, multilayer and metal-core boards made to your Gerbers, with the option of SMT assembly on our own line. Send your Gerber files for a quote.",
  alternates: { canonical: "/pcb-fabrication" },
  openGraph: {
    title: "PCB Fabrication | EMS Solutions India",
    description: "Bare boards made to your Gerbers, from prototype to production, with assembly on our SMT line.",
    url: "/pcb-fabrication",
  },
};

export default function PcbFabricationPage() {
  return (
    <>
      <PageHeader
        label="PCB fabrication"
        title="Bare boards, made to your Gerbers."
        intro="Single-sided, double-sided, multilayer and metal-core PCBs from prototype to production, ready to go straight onto our SMT line for assembly."
        enquiry="PCB Fabrication"
        cta="Send your Gerber files"
      />

      <section aria-label="How a PCB is fabricated" className="pb-24 md:pb-32">
        <Reveal className="container-x">
          <figure className="overflow-hidden rounded-lg ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(47,139,255,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static image, served as-is */}
            <img
              src={asset("/images/pcb-fabrication.jpg")}
              alt="PCB fabrication line with a copper plating tank, and the nine fabrication steps from base laminate to finished PCB"
              width={1600}
              height={899}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        </Reveal>
      </section>

      <FeatureCards
        id="board-types"
        label="What we fabricate"
        title="The board your design needs."
        items={boardTypes}
        columns={4}
      />

      <ProcessSteps
        id="fab-process"
        label="How it's made"
        title="From laminate to finished PCB, in nine steps."
        steps={fabProcess}
        tinted
        aside={
          <QuoteLink enquiry="PCB Fabrication" icon="arrowRight">
            Get a fabrication quote
          </QuoteLink>
        }
      />

      <FeatureCards
        id="fab-options"
        label="Options"
        title="Materials, finishes and colours."
        intro="Tell us what your design calls for and we will confirm it in the quotation."
        items={fabOptions}
      />

      <section aria-labelledby="fab-cta-title" className="border-t border-hairline py-24 md:py-32">
        <Reveal className="container-x flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="label flex items-center gap-3 text-accent">
              <span aria-hidden className="h-px w-6 bg-accent" />
              Start an order
            </p>
            <h2 id="fab-cta-title" className="mt-5 text-[2rem] leading-[1.08] font-medium md:text-[2.75rem]">
              Have Gerber files ready?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed md:text-lg">
              Send them with the quantity, layer count and finish, and we will reply with a quotation within 24 hours.
            </p>
          </div>
          <QuoteLink enquiry="PCB Fabrication" icon="arrowRight">
            Contact us
          </QuoteLink>
        </Reveal>
      </section>
    </>
  );
}
