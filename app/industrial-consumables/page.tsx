import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ConsumableProducts } from "@/components/products/ConsumableProducts";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Solder Wire & Solder Paste in Coimbatore",
  description:
    "Lead-free (Sn99.3/Cu0.7) and leaded (Sn63/Pb37) solder wire and no-clean solder paste for rework and SMT.",
  alternates: { canonical: "/industrial-consumables" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title: "Industrial Consumables | EMS Solutions India",
    description: "Solder wire and solder paste in RoHS-compliant and leaded alloys.",
    url: "/industrial-consumables",
  },
};

export default function IndustrialConsumablesPage() {
  return (
    <>
      <PageHeader
        label="Industrial consumables"
        title="Soldering consumables for your production line."
        intro="Solder wire and solder paste in lead-free and leaded alloys, from the same team that builds boards on our own SMT line. Tell us what you need and we will quote."
        enquiry="Industrial Consumables"
        cta="Request a quote"
      />
      <ConsumableProducts />
      <ContactSection defaultEnquiry="Industrial Consumables" />
    </>
  );
}
