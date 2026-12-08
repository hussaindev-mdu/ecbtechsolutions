import { asset } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";

/** Slow, endlessly scrolling strip of the certifications, directly under the hero. */
export function TrustMarquee() {
  const items = siteConfig.certifications;
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16" aria-hidden={hidden || undefined}>
      {items.map((c) => (
        <li key={c.code + hidden} className="flex shrink-0 items-center gap-4">
          <span className="grid h-11 w-14 place-items-center overflow-hidden rounded-md bg-white p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(c.logo)} alt={hidden ? "" : c.code} loading="lazy" className="h-full w-full object-contain" />
          </span>
          <span className="font-mono text-[0.75rem] tracking-[0.08em] whitespace-nowrap text-muted uppercase">{c.code}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Certifications" className="relative border-y border-hairline bg-surface/40 py-6">
      <div className="marquee group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
