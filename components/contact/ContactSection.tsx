import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { EnquiryType } from "@/lib/contact-schema";
import { fullAddress, publicEmail, siteConfig, whatsappHref } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

function MapEmbed() {
  const { lat, lng } = siteConfig.geo;
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-hairline bg-surface">
      <iframe
        title={`Map showing ${siteConfig.name} in Coimbatore`}
        src={`https://maps.google.com/maps?q=${lat},${lng}&z=13&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.9)_hue-rotate(185deg)_brightness(0.95)_contrast(0.9)]"
      />
    </div>
  );
}

export function ContactSection({
  headingLevel = 2,
  defaultEnquiry,
}: {
  headingLevel?: 1 | 2;
  /** Pre-selects the enquiry type (e.g. on the ESD products page). */
  defaultEnquiry?: EnquiryType;
}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-hairline py-24 md:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          {headingLevel === 1 ? (
            <Reveal className="max-w-2xl">
              <p className="label flex items-center gap-3 text-accent">
                <span aria-hidden className="h-px w-6 bg-accent" />
                Contact · Quote
              </p>
              <h1 id="contact-title" className="mt-5 text-[2.25rem] leading-[1.05] font-medium md:text-[3.25rem]">
                Tell us what you&rsquo;re building.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">
                Send your Gerber files, BOM or requirements and we&rsquo;ll come back with a quote.
              </p>
            </Reveal>
          ) : (
            <SectionHeader
              id="contact-title"
              label="Contact · Quote"
              title="Tell us what you're building."
              intro="Send your Gerber files, BOM or requirements and we'll come back with a quote."
            />
          )}

          <Reveal delay={0.08} className="mt-12 space-y-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-4">
                <Icon name="phone" size={20} className="text-accent" />
                <a href={`tel:${siteConfig.phone.tel}`} className="text-ink hover:text-accent">
                  {siteConfig.phone.display}
                </a>
              </li>
              {publicEmail && (
                <li className="flex items-center gap-4">
                  <Icon name="mail" size={20} className="text-accent" />
                  <a href={`mailto:${publicEmail}`} className="text-ink hover:text-accent">
                    {publicEmail}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-4">
                <Icon name="pin" size={20} className="shrink-0 text-accent" />
                <span>{fullAddress}</span>
              </li>
            </ul>
            <MapEmbed />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.lat},${siteConfig.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="label inline-flex items-center gap-2 text-muted hover:text-ink"
            >
              Open in Google Maps <Icon name="arrowRight" size={14} />
            </a>
            <p className="text-sm">
              Prefer chat?{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2 hover:text-accent">
                Message us on WhatsApp
              </a>
              .
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-7 lg:pl-8">
          <div id="quote" className="rounded-[3px] border border-hairline bg-surface p-6 md:p-10">
            <ContactForm defaultEnquiry={defaultEnquiry} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
