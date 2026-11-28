import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ComponentsSection } from "@/components/products/ComponentsSection";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Electronic Components Wholesale in Coimbatore | EMS Solutions India",
  description:
    "Electronic components wholesale in Coimbatore: microcontrollers and ICs, resistors, capacitors, connectors, diodes, power components, LEDs, sensors and crystals. Genuine parts in bulk. Send your BOM for a quote.",
  alternates: { canonical: "/components" },
  openGraph: {
    title: "Electronic Components Wholesale in Coimbatore | EMS Solutions India",
    description: "Genuine electronic components in bulk, quoted against your BOM.",
    url: "/components",
  },
};

export default function ComponentsPage() {
  return (
    <>
      <PageHeader
        label="Electronic components wholesale"
        title="Electronic components, in bulk."
        intro="Genuine, traceable parts for production lines, OEMs and R&D teams in Coimbatore and across India. Send us your BOM and we quote the full list."
        enquiry="Electronic Components"
        cta="Send your BOM for a quote"
      />
      <ComponentsSection />
      <ContactSection defaultEnquiry="Electronic Components" />
    </>
  );
}
