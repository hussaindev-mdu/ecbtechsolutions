import type { ReactNode } from "react";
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
        <span aria-hidden className="h-px w-6 bg-accent" />
        {label}
      </p>
      <h2 id={id} className="mt-5 text-[2rem] leading-[1.08] font-medium md:text-[2.75rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-xl text-base leading-relaxed md:text-lg">{intro}</p>}
    </Reveal>
  );
}
