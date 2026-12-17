import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { EsdProducts } from "@/components/products/EsdProducts";
import { EsdSection } from "@/components/products/EsdSection";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "ESD Products in Coimbatore | Mats & Wrist Straps",
  description:
    "ESD mats, wrist straps, bins, shielding bags, ionizers, footwear and garments for protected work areas.",
  alternates: { canonical: "/esd-products" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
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
