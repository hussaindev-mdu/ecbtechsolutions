import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Services } from "@/components/home/Services";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "PCB & Electronics Services in Coimbatore",
  description:
    "PCB design, fabrication, assembly, 3D printing, component sourcing, ESD products and soldering consumables in Coimbatore.",
  alternates: { canonical: "/services" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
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
