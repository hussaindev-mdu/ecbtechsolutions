import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/ui/Footer";
import { FloatingUiProvider } from "@/components/ui/FloatingUi";
import { ServiceJsonLd } from "@/components/ui/ServiceJsonLd";
import { Nav } from "@/components/ui/Nav";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SpotlightEffect } from "@/components/ui/SpotlightEffect";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ProcessViewerProvider } from "@/components/process/ProcessViewerProvider";
import { pageBackground } from "@/lib/frames";
import { publicEmail, siteConfig } from "@/lib/site-config";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "EMS Solutions India | PCB Assembly, Electronic Components & ESD Products in Coimbatore",
    template: "%s",
  },
  description:
    "PCB assembly in Coimbatore: SMT assembly from prototypes to production, electronic components wholesale and ESD products from one partner. EMS Solutions India, Tamil Nadu.",
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: pageBackground,
  colorScheme: "dark",
};

function LocalBusinessJsonLd() {
  const { address, geo } = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phone.tel,
    email: publicEmail ?? undefined,
    image: `${siteConfig.url}/opengraph-image`,
    description:
      "Electronics manufacturing services (SMT PCB assembly), electronic components wholesale and ESD products in Coimbatore, Tamil Nadu.",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street.includes("[") ? undefined : address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode.includes("[") ? undefined : address.postalCode,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
    areaServed: "IN",
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    makesOffer: siteConfig.businesses.map((b) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: b.full },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("ems-theme");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      data-theme="dark"
      // Browser extensions (Grammarly, translators, dark-mode tools) often add attributes here before React loads.
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        {/* Apply the saved theme before first paint (no flash). Dark is the default. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-svh" suppressHydrationWarning>
        <FloatingUiProvider>
          <ProcessViewerProvider>
            <ScrollProgress />
            <SpotlightEffect />
            <Nav />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppButton />
          </ProcessViewerProvider>
        </FloatingUiProvider>
        <LocalBusinessJsonLd />
        <ServiceJsonLd />
      </body>
    </html>
  );
}
