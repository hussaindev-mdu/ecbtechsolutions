import Link from "next/link";
import { fullAddress, siteConfig, whatsappHref } from "@/lib/site-config";
import { CircuitPattern } from "./CircuitPattern";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Our Process", href: "/#process" },
  { label: "PCB Assembly", href: "/pcb-assembly" },
  { label: "Components", href: "/components" },
  { label: "ESD Products", href: "/esd-products" },
  { label: "Contact & Quote", href: "/contact" },
];

export function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden border-t border-hairline">
      <CircuitPattern className="-bottom-40 -right-72 h-[420px] w-[640px] opacity-70" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-xl text-ink">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            PCB assembly, electronic components and ESD products, from our facility in Coimbatore, Tamil Nadu.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic leading-relaxed">
            <p>{fullAddress}</p>
            <p>
              <a href={`tel:${siteConfig.phone.tel}`} className="hover:text-white">
                {siteConfig.phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </p>
            <p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Quick links" className="md:col-span-3">
          <p className="label text-muted">Quick links</p>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Businesses" className="md:col-span-4">
          <p className="label text-muted">What we do</p>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.businesses.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="hover:text-white">
                  {b.full}
                </Link>
              </li>
            ))}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-8 flex gap-5 text-sm">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-white">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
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
