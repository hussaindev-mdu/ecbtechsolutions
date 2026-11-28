import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { firstFrame } from "@/lib/frames";

export function ProcessTeaser() {
  return (
    <section aria-labelledby="teaser-title" className="relative isolate overflow-hidden border-y border-hairline">
      <Image
        src={firstFrame("line", "desktop")}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center opacity-70"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-bg via-bg/80 to-bg/20" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-bg to-transparent" />
      <div className="container-x py-24 md:py-36">
        <Reveal className="max-w-xl">
          <p className="label flex items-center gap-3 text-accent">
            <span aria-hidden className="h-px w-6 bg-accent" />
            Inside the factory
          </p>
          <h2 id="teaser-title" className="mt-5 text-[2rem] leading-[1.08] font-medium md:text-[2.75rem]">
            See how your board is built
          </h2>
          <p className="mt-5 text-base leading-relaxed md:text-lg">
            Follow a board through our SMT line, from solder paste to final inspection.
          </p>
          <ButtonLink href="/process" icon="arrowRight" className="mt-9">
            Explore our SMT process
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
