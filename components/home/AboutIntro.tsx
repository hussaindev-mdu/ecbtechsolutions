import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/lib/site-config";

/** "Who we are": short story built only from confirmed facts, plus an at-a-glance card. */
export function AboutIntro() {
  const cities = siteConfig.cities.map((c) => c.name);
  const glance: { label: string; value: string }[] = [
    { label: "Based in", value: "Coimbatore, Tamil Nadu" },
    { label: "Experience", value: `${siteConfig.experienceYears}+ years in the industry` },
    { label: "Services", value: "Design · Fabrication · Assembly · Sourcing · ESD · Consumables" },
    { label: "Minimum order", value: "None" },
    { label: "Quotation", value: "Within 24 hours" },
    { label: "Customers in", value: cities.join(", ") },
  ];

  return (
    <section aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeader
            id="about-title"
            label="Who we are"
            title="One team for your board, from first design to finished product."
          />
          <Reveal delay={0.08} className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed md:text-lg">
            <p>
              EMS Solutions India is an electronics manufacturing services company in Coimbatore, Tamil Nadu. We design,
              fabricate and assemble printed circuit boards, source the components that go on them, and supply the ESD
              products and soldering consumables that production lines run on.
            </p>
            <p>
              With {siteConfig.experienceYears}+ years in the industry, we work with customers in {cities.slice(0, -1).join(", ")} and{" "}
              {cities[cities.length - 1]}: from engineers who need a single prototype to teams scaling to volume
              production.
            </p>
            <p>
              There is no minimum order, you receive a quotation within 24 hours, and our quality system is certified to
              ISO 9001, IATF 16949, ISO 13485, AS9100D and ISO 27001, with workmanship to IPC-A-610.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
            <div className="flex items-center gap-3 border-b border-hairline px-7 py-5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-hairline-strong text-teal">
                <Icon name="chip" size={18} />
              </span>
              <p className="label text-ink">At a glance</p>
            </div>
            <dl>
              {glance.map((g) => (
                <div key={g.label} className="grid grid-cols-5 gap-4 border-b border-hairline px-7 py-4 last:border-b-0">
                  <dt className="label col-span-2 pt-0.5 text-muted">{g.label}</dt>
                  <dd className="col-span-3 text-[0.9375rem] text-ink">{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
