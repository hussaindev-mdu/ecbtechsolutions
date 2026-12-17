"use client";

import { usePathname } from "next/navigation";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

/** Service + BreadcrumbList structured data for each service page (from lib/services.ts). */
export function ServiceJsonLd() {
  const path = (usePathname() ?? "").replace(/\/$/, "");
  const service = services.find((s) => s.href === path);
  if (!service) return null;
  const url = `${siteConfig.url}${service.href}/`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        description: service.text,
        url,
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: "IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: service.name, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
