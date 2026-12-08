import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Certifications } from "@/components/home/Certifications";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { HomeHero } from "@/components/home/HomeHero";
import { Industries } from "@/components/home/Industries";
import { NumbersBand } from "@/components/home/NumbersBand";
import { Presence } from "@/components/home/Presence";
import { ProcessOverview } from "@/components/home/ProcessOverview";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { TraceDivider } from "@/components/ui/TraceDivider";
import { siteConfig } from "@/lib/site-config";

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
      <HomeHero />
      <TrustMarquee />
      <ProcessOverview />
      <TraceDivider />
      <Services />
      <WhyUs />
      {siteConfig.show.stats && <NumbersBand />}
      <Presence />
      <TraceDivider />
      <Certifications />
      <Industries />
      {siteConfig.show.testimonials && <Testimonials />}
      <TraceDivider />
      <ContactSection />
    </>
  );
}
