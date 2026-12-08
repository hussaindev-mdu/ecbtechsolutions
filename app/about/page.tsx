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
  title: "About EMS Solutions India | PCB Design, Assembly & Component Sourcing in Coimbatore",
  description:
    "EMS Solutions India is an electronics manufacturing services company in Coimbatore: PCB design, fabrication, assembly, component sourcing, ESD products and consumables. No MOQ, quotations within 24 hours, certified quality.",
  alternates: { canonical: "/about" },
  openGraph: {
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
