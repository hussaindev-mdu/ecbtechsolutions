import { Icon, type IconName } from "@/components/ui/Icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** The four commitments, shown as large figures. */
const promises: { figure: string; title: string; text: string }[] = [
  {
    figure: "No MOQ",
    title: "No minimum order quantity",
    text: "Order a single prototype board or a full production run. Every order goes through the same process and inspection.",
  },
  {
    figure: "1 → Mass",
    title: "Prototype to mass volume production",
    text: "Start with a few boards, then scale to volume production on the same line, with the same process and quality checks.",
  },
  {
    figure: "Full BOM",
    title: "Components procurement",
    text: "We source every part on your BOM by manufacturer part number, so assembly starts on schedule.",
  },
  {
    figure: "24 hrs",
    title: "Quotation within 24 hours",
    text: "Send your Gerber files and BOM. You get a detailed quotation within 24 hours.",
  },
];

const support: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "inspect",
    title: "Quality inspection at every stage",
    text: "Solder paste inspection before placement and automated optical inspection after reflow, on every board.",
  },
  {
    icon: "pin",
    title: "Local support in Coimbatore",
    text: "Talk directly to the engineers who build your boards, and visit the line whenever you need to.",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-glow relative border-t border-hairline py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="why-title"
            label="Why EMS Solutions India"
            title="Built for teams who ship hardware."
            intro="One partner from the first prototype to volume production, with the parts sourced for you."
          />
          <Reveal className="md:pb-1">
            <QuoteLink enquiry="PCB Assembly" icon="arrowRight">
              Get a quote in 24 hours
            </QuoteLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.06}
              className="spot group relative overflow-hidden rounded-xl border border-hairline bg-surface/70 p-6 transition-colors duration-500 ease-precise hover:border-hairline-strong md:p-7"
            >
              <span aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-px opacity-70" />
              <p className="text-brand-gradient font-display text-[2.25rem] leading-none font-medium tracking-[-0.03em] md:text-[2.5rem]">
                {p.figure}
              </p>
              <h3 className="mt-6 text-[1.0625rem] leading-snug font-medium">{p.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{p.text}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {support.map((s, i) => (
            <Reveal
              key={s.title}
              delay={0.1 + i * 0.06}
              className="spot relative flex items-start gap-5 overflow-hidden rounded-xl border border-hairline p-6 md:p-7"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-hairline-strong text-teal">
                <Icon name={s.icon} size={22} />
              </span>
              <div>
                <h3 className="text-[1.0625rem] leading-snug font-medium">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
