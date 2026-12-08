import type { ReactNode } from "react";
import { AnimatedHeading } from "./AnimatedHeading";
import { Reveal } from "./Reveal";

export function SectionHeader({
  label,
  title,
  intro,
  className = "",
  id,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="label flex items-center gap-3 text-accent">
        <span aria-hidden className="bg-brand-gradient h-px w-10" />
        {label}
      </p>
      <AnimatedHeading id={id} className="mt-5 text-[2.125rem] leading-[1.05] font-medium tracking-[-0.025em] md:text-[clamp(2.75rem,3.6vw,3.5rem)]">
        {title}
      </AnimatedHeading>
      {intro && <p className="mt-5 max-w-xl text-base leading-relaxed md:text-lg">{intro}</p>}
    </Reveal>
  );
}
