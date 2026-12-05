import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { EsdProducts } from "@/components/products/EsdProducts";
import { EsdSection } from "@/components/products/EsdSection";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "ESD Products in Coimbatore | Mats, Wrist Straps, Bags | EMS Solutions India",
  description:
    "ESD products in Coimbatore: ESD mats, wrist straps and grounding, bins and trays, shielding bags, ionizers, ESD footwear, garments and tools for production floors and labs.",
  alternates: { canonical: "/esd-products" },
  openGraph: {
    title: "ESD Products in Coimbatore | EMS Solutions India",
    description: "Static control products for production floors, labs and stores.",
    url: "/esd-products",
  },
};

export default function EsdProductsPage() {
  return (
    <>
      <PageHeader
        label="ESD products"
        title="ESD protection for every workstation."
        intro="Mats, straps, packaging, ionizers and garments to set up and maintain an ESD-protected area, the same products we use on our own line."
        enquiry="ESD Products"
        cta="Ask about ESD products"
      />
      <EsdProducts />
      <EsdSection />
      <ContactSection defaultEnquiry="ESD Products" />
    </>
  );
}
