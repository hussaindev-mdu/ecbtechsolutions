import { Icon, type IconName } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const points: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "partner",
    title: "One partner for assembly and components",
    text: "We source the parts and build the boards, so there is one order, one schedule and one point of contact.",
  },
  {
    icon: "inspect",
    title: "Quality inspection at every stage",
    text: "Paste inspection before placement and automated optical inspection after reflow, on every board.",
  },
  {
    icon: "clock",
    title: "Fast turnaround",
    text: "Our own SMT line and stocked components keep prototypes and repeat orders moving quickly.",
  },
  {
    icon: "pin",
    title: "Local support in Coimbatore",
    text: "Talk to the engineers who build your boards, and visit the line whenever you need to.",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <SectionHeader
          id="why-title"
          className="lg:col-span-4"
          label="Why EMS Solutions India"
          title="Built for teams who ship hardware."
        />
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08} className="border-t border-hairline pt-7">
              <Icon name={p.icon} size={28} className="text-accent" />
              <h3 className="mt-6 text-lg font-medium leading-snug">{p.title}</h3>
              <p className="mt-3 leading-relaxed">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
