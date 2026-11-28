import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Quote | EMS Solutions India, Coimbatore",
  description:
    "Request a quote for PCB assembly, electronic components or ESD products in Coimbatore. Upload your Gerber files or BOM, call +91 98945 79904 or message us on WhatsApp.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Quote | EMS Solutions India, Coimbatore",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection headingLevel={1} />
    </div>
  );
}
