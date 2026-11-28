import { CircuitPattern } from "@/components/ui/CircuitPattern";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappHref } from "@/lib/site-config";

export function ProcessCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-hairline py-24 md:py-36">
      <CircuitPattern className="-right-20 top-0 h-[420px] w-[640px]" />
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <p className="label flex items-center gap-3 text-accent">
            <span aria-hidden className="h-px w-6 bg-accent" />
            Start a build
          </p>
          <h2 id="cta-title" className="mt-6 text-[2.25rem] leading-[1.04] font-medium md:text-[3.75rem]">
            Have a board to build?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">
            Send us your Gerber files and BOM. We&rsquo;ll review them and come back with a quote and lead time.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <QuoteLink enquiry="PCB Assembly" icon="upload">
              Upload your Gerber &amp; BOM
            </QuoteLink>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-[3px] border border-hairline-strong px-6 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:border-whatsapp hover:text-white"
            >
              <WhatsAppIcon size={20} className="text-whatsapp" />
              WhatsApp us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
