import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { AboutIntro } from "@/components/home/AboutIntro";
import { Certifications } from "@/components/home/Certifications";
import { NumbersBand } from "@/components/home/NumbersBand";
import { Presence } from "@/components/home/Presence";
import { Services } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About EMS Solutions India, Coimbatore",
  description:
    "Coimbatore electronics manufacturer: PCB design, fabrication, assembly, component sourcing and ESD supplies.",
  alternates: { canonical: "/about" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title: "About EMS Solutions India",
    description: "One electronics partner in Coimbatore, serving customers across South and West India.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title="Your electronics partner in Coimbatore."
        intro="We design, fabricate and assemble boards, source the parts and supply the ESD products and consumables your line needs. One team, no minimum order."
        cta="Get a quote"
      />
      <AboutIntro />
      <NumbersBand />
      <Services />
      <WhyUs />
      <Presence />
      <Certifications />
      <ContactSection />
    </>
  );
}
