import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ConsumableProducts } from "@/components/products/ConsumableProducts";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Industrial Consumables in Coimbatore | Solder Wire & Solder Paste | EMS Solutions India",
  description:
    "Industrial consumables in Coimbatore: solder wire and no-clean solder paste in lead-free (Sn99.3/Cu0.7, RoHS compliant) and leaded (Sn63/Pb37) alloys, for hand soldering, rework and SMT assembly. Request a quote.",
  alternates: { canonical: "/industrial-consumables" },
  openGraph: {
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
