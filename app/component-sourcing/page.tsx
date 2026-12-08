import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ComponentsSection } from "@/components/products/ComponentsSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { Checklist, Faq, FeatureCards, ProcessSteps } from "@/components/ui/Sections";
import {
  engagementModels,
  quoteChecklist,
  sourcingFaq,
  sourcingFaqExtra,
  sourcingIndustries,
  sourcingNetwork,
  sourcingSnapshot,
  sourcingTraceability,
  sourcingProcess,
  sourcingQuality,
  sourcingTypes,
} from "@/lib/content/component-sourcing";
import { asset } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Electronic Component Sourcing in Coimbatore | EMS Solutions India",
  description:
    "Electronic component sourcing and wholesale in Coimbatore: active and passive components sourced to your BOM by manufacturer part number. BOM quotes within 24 hours, no MOQ. Sourcing only or turnkey with PCB assembly.",
  alternates: { canonical: "/component-sourcing" },
  openGraph: {
    title: "Electronic Component Sourcing | EMS Solutions India",
    description: "Active and passive components sourced against your BOM. Quotes within 24 hours, no MOQ.",
    url: "/component-sourcing",
  },
};

export default function ComponentSourcingPage() {
  return (
    <>
      <PageHeader
        label="Component sourcing"
        title="Electronic components, sourced against your BOM."
        intro="Active and passive components, sourced to the manufacturer part numbers on your BOM. Send your BOM and get a line-by-line quotation within 24 hours. No minimum order."
        enquiry="Electronic Components"
        cta="Send your BOM for a quote"
        stats={sourcingSnapshot}
      />

      <section aria-label="Electronic components we source" className="pb-24 md:pb-32">
        <Reveal className="container-x">
          <figure className="overflow-hidden rounded-lg bg-white ring-1 ring-hairline shadow-[0_30px_80px_-30px_var(--shadow-brand)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static image, served as-is */}
            <img
              src={asset("/images/component-sourcing.jpg")}
              alt="Electronic components we source: active components, passive components, package types (BGA, QFP, QFN, SOIC, SOT, TO-220 and more), SMD and through-hole mount types, and other common parts such as relays, connectors, switches, sensors and wireless modules"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        </Reveal>
      </section>

      <FeatureCards
        id="sourcing-types"
        label="What we source"
        title="Every line on your BOM."
        intro="From passives to ICs, one partner sources the full list, to the MPNs on your BOM."
        items={sourcingTypes}
        columns={2}
      />

      <FeatureCards
        id="sourcing-network"
        label="Our sourcing network"
        title="Where your parts come from."
        intro="Different channels for different parts, chosen line by line for price, lead time and risk."
        items={sourcingNetwork}
        columns={4}
        tinted
      />

      <ComponentsSection />

      <ProcessSteps
        id="sourcing-process"
        label="How sourcing works"
        title="From BOM to kitted parts."
        steps={sourcingProcess}
        tinted
        aside={
          <QuoteLink enquiry="Electronic Components" icon="arrowRight">
            Send your BOM
          </QuoteLink>
        }
      />

      <FeatureCards
        id="sourcing-traceability"
        label="Quality & traceability"
        title="Every part accounted for."
        intro="Checks and records that scale with what your application needs."
        items={sourcingTraceability}
        columns={4}
      />

      <FeatureCards
        id="sourcing-industries"
        label="Who we source for"
        title="From one prototype to legacy production."
        items={sourcingIndustries}
        columns={4}
        tinted
      />

      <FeatureCards
        id="sourcing-quality"
        label="Why source with us"
        title="Straightforward sourcing, no minimums."
        items={sourcingQuality}
        columns={4}
      />

      <FeatureCards
        id="engagement"
        label="Ways to work with us"
        title="Sourcing on its own, or turnkey."
        intro="Combine sourcing with assembly on our SMT line and receive finished, inspected boards."
        items={engagementModels}
        tinted
      />

      <Checklist
        id="quote-checklist"
        label="Request a quote"
        title="What to send for a sourcing quote."
        intro="The more of this we have, the faster and more accurate your quotation."
        items={quoteChecklist}
        aside={
          <QuoteLink enquiry="Electronic Components" icon="upload">
            Upload your BOM
          </QuoteLink>
        }
      />

      <Faq id="sourcing-faq" title="Component sourcing questions, answered." items={[...sourcingFaq, ...sourcingFaqExtra]} />
      <ContactSection defaultEnquiry="Electronic Components" />
    </>
  );
}
