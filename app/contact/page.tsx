import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Request a PCB Assembly Quote | Coimbatore",
  description:
    "Upload your Gerber files or BOM for a quote, or reach us on +91 98945 79904 or WhatsApp.",
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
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
