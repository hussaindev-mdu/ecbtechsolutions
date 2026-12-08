import { CircuitPattern } from "@/components/ui/CircuitPattern";
import { ThemedImage } from "@/components/ui/ThemedImage";
import { Intro } from "./HeroIntro";

/**
 * Home hero: the same layout in both themes, with the theme's own photo of the SMT line.
 * It is a normal static section: scrolling never enters the process. The process opens
 * only when someone clicks "See our process".
 */
export function HomeHero() {
  return (
    <section aria-label="EMS Solutions India" className="relative overflow-hidden pt-[5.25rem] md:pt-[5.75rem]">
      {/* Ambient depth: drifting brand-colour glows and a faint engineering grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <div className="hero-grid" />
        <CircuitPattern className="-right-24 top-10 hidden h-[520px] w-[780px] md:block" />
      </div>
      <div className="container-x relative z-10">
        <div className="max-w-3xl">
          <Intro />
        </div>
      </div>
      <div className="relative mx-auto mt-2 max-w-[1560px] md:-mt-24 lg:-mt-32">
        <ThemedImage
          src="/images/hero-line-dark.webp"
          srcLight="/images/hero-line-light.webp"
          alt="Our SMT assembly line: loader, solder paste printer, inspection, two pick-and-place machines, reflow oven, AOI and unloader"
          width={1774}
          height={887}
          fetchPriority="high"
          className="feather h-auto w-full"
        />
      </div>
    </section>
  );
}
