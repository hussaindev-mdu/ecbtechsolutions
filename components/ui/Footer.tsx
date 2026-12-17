import Link from "next/link";
import { ProcessLink } from "@/components/process/ProcessTrigger";
import { ThemedImage } from "./ThemedImage";
import { fullAddress, publicEmail, siteConfig, whatsappHref } from "@/lib/site-config";
import { CertificationStrip } from "@/components/home/Certifications";
import { CircuitPattern } from "./CircuitPattern";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our SMT process", href: "/#process", process: true },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact & quote", href: "/contact" },
];

export function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden border-t border-hairline">
      <CircuitPattern className="-bottom-40 -right-72 h-[420px] w-[640px] opacity-70" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          {siteConfig.logo ? (
            <ThemedImage
              src={siteConfig.logo.src}
              srcLight={siteConfig.logo.srcLight}
              alt={siteConfig.name}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              className="h-14 w-auto"
            />
          ) : (
            <p className="font-display text-xl text-ink">{siteConfig.name}</p>
          )}
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            PCB design, fabrication, assembly, component sourcing and ESD products from Coimbatore, Tamil Nadu.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic leading-relaxed">
            <p>{fullAddress}</p>
            <p>
              <a href={`tel:${siteConfig.phone.tel}`} className="hover:text-ink">
                {siteConfig.phone.display}
              </a>
            </p>
            {publicEmail && (
              <p>
                <a href={`mailto:${publicEmail}`} className="hover:text-ink">
                  {publicEmail}
                </a>
              </p>
            )}
            <p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                WhatsApp
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Services" className="md:col-span-4">
          <p className="label text-muted">Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.businesses.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="transition-colors hover:text-ink">
                  {b.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="transition-colors hover:text-ink">
                All services
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-3">
          <p className="label text-muted">Company</p>
          <ul className="mt-5 space-y-3 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                {"process" in l && l.process ? (
                  <ProcessLink className="transition-colors hover:text-ink">{l.label}</ProcessLink>
                ) : (
                  <Link href={l.href} className="transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-8 flex gap-5 text-sm">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-ink">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>

      <div className="border-t border-hairline">
        <div className="container-x flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:gap-8">
          <p className="label text-muted">Locations</p>
          <ul aria-label="Locations" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink">
            {siteConfig.locations.map((city) => (
              <li key={city} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal" />
                {city}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="container-x flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:gap-8">
          <p className="label text-muted">Certified</p>
          <CertificationStrip />
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="label">Coimbatore · Tamil Nadu · India</p>
        </div>
      </div>
    </footer>
  );
}
