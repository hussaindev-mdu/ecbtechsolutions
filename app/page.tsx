import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ComponentsSection } from "@/components/home/ComponentsSection";
import { EsdSection } from "@/components/home/EsdSection";
import { Hero } from "@/components/home/Hero";
import { Industries } from "@/components/home/Industries";
import { NumbersBand } from "@/components/home/NumbersBand";
import { Pillars } from "@/components/home/Pillars";
import { ProcessTeaser } from "@/components/home/ProcessTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";

export const metadata: Metadata = {
  title: "EMS Solutions India | PCB Assembly, Electronic Components & ESD Products in Coimbatore",
  description:
    "PCB assembly in Coimbatore with in-house SMT assembly, from prototypes to production. Electronic components wholesale and ESD products in Coimbatore, all from one partner.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "EMS Solutions India | PCB Assembly, Components & ESD Products, Coimbatore",
    description:
      "SMT PCB assembly, electronic components wholesale and ESD products from one partner in Coimbatore, Tamil Nadu.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <ProcessTeaser />
      <ComponentsSection />
      <EsdSection />
      <WhyUs />
      <Industries />
      <NumbersBand />
      <Testimonials />
      <ContactSection />
    </>
  );
}
