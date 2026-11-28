import type { ReactNode } from "react";
import { CircuitPattern } from "./CircuitPattern";
import { QuoteLink } from "./QuoteLink";
import { Reveal } from "./Reveal";
import type { EnquiryType } from "@/lib/contact-schema";

/** Top of an inner page: label, H1, intro and a quote button. */
export function PageHeader({
  label,
  title,
  intro,
  enquiry,
  cta = "Get a quote",
  children,
}: {
  label: string;
  title: ReactNode;
  intro: ReactNode;
  enquiry?: EnquiryType;
  cta?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      <CircuitPattern className="-right-32 top-16 h-[460px] w-[700px]" />
      <div className="container-x relative">
        <Reveal>
          <p className="label flex items-center gap-3 text-accent">
            <span aria-hidden className="h-px w-6 bg-accent" />
            {label}
          </p>
          <h1 className="mt-6 max-w-4xl text-[2.5rem] leading-[1.02] font-medium md:text-[clamp(3rem,5.6vw,4.75rem)]">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">{intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <QuoteLink enquiry={enquiry} icon="arrowRight">
              {cta}
            </QuoteLink>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
