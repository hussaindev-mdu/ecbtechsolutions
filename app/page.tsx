import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Certifications } from "@/components/home/Certifications";
import { Hero } from "@/components/home/Hero";
import { LineHero } from "@/components/home/LineHero";
import { Industries } from "@/components/home/Industries";
import { NumbersBand } from "@/components/home/NumbersBand";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { StaticProcess } from "@/components/process/StaticProcess";
import { siteConfig } from "@/lib/site-config";

/**
 * Which scroll sequence the home hero uses.
 * "line": SMT line flythrough with process captions (current).
 * "pcb":  PCB assembly sequence ending on the finished board (hidden for now).
 */
const HOME_HERO: "line" | "pcb" = "line";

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
      {HOME_HERO === "line" ? (
        <>
          <LineHero />
          <StaticProcess />
        </>
      ) : (
        <Hero />
      )}
      <Services />
      <WhyUs />
      <Certifications />
      <Industries />
      {siteConfig.show.stats && <NumbersBand />}
      {siteConfig.show.testimonials && <Testimonials />}
      <ContactSection />
    </>
  );
}
