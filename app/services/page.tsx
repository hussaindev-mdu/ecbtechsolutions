import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Services } from "@/components/home/Services";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Services | PCB Design, Fabrication, Assembly & Component Sourcing | EMS Solutions India",
  description:
    "PCB design, PCB fabrication, PCB assembly, electronic component sourcing, ESD products and industrial consumables from one team in Coimbatore. No MOQ, quotations within 24 hours.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | EMS Solutions India",
    description: "Design, fabrication, assembly, sourcing and ESD products from one team in Coimbatore.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Everything your board needs, in one place."
        intro="Design it, fabricate it, source the parts, assemble it and protect your line. One team, no minimum order, and a quotation within 24 hours."
        cta="Get a quote"
      />
      <Services showHeader={false} />
      <ContactSection />
    </>
  );
}
