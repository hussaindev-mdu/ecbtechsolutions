import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { asset } from "@/lib/base-path";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureCards } from "@/components/ui/Sections";
import { designServices } from "@/lib/content/pcb-design";

export const metadata: Metadata = {
  title: "PCB Design Services in Coimbatore",
  description:
    "Schematic design, PCB layout and DFM review in Coimbatore, with component sourcing and SMT assembly on our own line.",
  alternates: { canonical: "/pcb-design" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title: "PCB Design Services | EMS Solutions India",
    description: "Schematic, layout and DFM review, from design to assembled boards.",
    url: "/pcb-design",
  },
};

export default function PcbDesignPage() {
  return (
    <>
      <PageHeader
        label="PCB design"
        title="From idea to a board that is ready to build."
        intro="Schematic design, PCB layout and manufacturability reviews by a team that also sources the parts and assembles the boards. Tell us about your project and we will get back to you."
        enquiry="PCB Design"
        cta="Discuss your design"
        media={
          <figure className="relative overflow-hidden rounded-lg ring-1 ring-hairline shadow-[0_30px_80px_-30px_var(--shadow-brand)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static image, served as-is */}
            <img
              src={asset("/images/pcb-design.jpg")}
              alt="Engineer designing a PCB layout on a large monitor, with the 3D board preview beside the layout"
              width={1600}
              height={900}
              fetchPriority="high"
              className="h-auto w-full"
            />
            <span aria-hidden className="bg-brand-gradient absolute inset-x-0 bottom-0 h-px" />
          </figure>
        }
      />

      <FeatureCards
        id="design-services"
        label="Design services"
        title="Designed to be built."
        intro="Every design is reviewed with assembly in mind, so it moves straight into production without surprises."
        items={designServices}
        columns={4}
      />

      <section aria-labelledby="design-cta-title" className="border-t border-hairline py-24 md:py-32">
        <Reveal className="container-x flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="label flex items-center gap-3 text-accent">
              <span aria-hidden className="h-px w-6 bg-accent" />
              Start a design
            </p>
            <h2 id="design-cta-title" className="mt-5 text-[2rem] leading-[1.08] font-medium md:text-[2.75rem]">
              Have a product in mind?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed md:text-lg">
              Share your requirements, sketches or an existing design. We will review it and reply with next steps.
            </p>
          </div>
          <QuoteLink enquiry="PCB Design" icon="arrowRight">
            Contact us
          </QuoteLink>
        </Reveal>
      </section>
    </>
  );
}
