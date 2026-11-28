"use client";

import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ScrollSequence, useSequenceProgress } from "@/components/scroll-sequence/ScrollSequence";
import { useRangeFade } from "@/components/scroll-sequence/useRangeFade";
import { useFloatingUi } from "@/components/ui/FloatingUi";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { processSteps, stepperSteps, type ProcessStep } from "@/lib/process-steps";

const STEPPER_H = { mobile: 56, desktop: 76 };

function Caption({ step, progress }: { step: ProcessStep; progress: MotionValue<number> }) {
  const { opacity, y, pointerEvents, visibility } = useRangeFade(progress, step.start, step.end, 0.025, 20);
  return (
    <motion.div
      style={{ opacity, y, pointerEvents, visibility }}
      className="absolute inset-x-0 bottom-[calc(56px+5.25rem)] container-x md:bottom-[calc(76px+1.5rem)]"
    >
      <div className="max-w-[22rem] rounded-[3px] border border-hairline bg-surface p-5 md:max-w-sm md:p-6 portrait:max-w-none md:portrait:max-w-md">
        <p className="label text-accent">{step.step ? `Step ${step.step}` : "SMT line"}</p>
        <h2 className="mt-3 text-xl leading-tight font-medium md:text-2xl">{step.title}</h2>
        <p className="mt-2 text-sm leading-relaxed md:text-[0.9375rem]">{step.text}</p>
        {step.cta && (
          <QuoteLink icon="arrowRight" className="mt-5 !h-11">
            Get a quote
          </QuoteLink>
        )}
      </div>
    </motion.div>
  );
}

function StepperItem({
  step,
  progress,
  active,
  onSelect,
}: {
  step: ProcessStep;
  progress: MotionValue<number>;
  active: boolean;
  onSelect: () => void;
}) {
  const fill = useTransform(progress, [step.start, step.end], [0, 1], { clamp: true });
  return (
    <li className="relative flex-1">
      <button
        type="button"
        onClick={onSelect}
        aria-current={active ? "step" : undefined}
        aria-label={`Step ${step.step}: ${step.title}`}
        className="group flex h-full w-full items-center justify-center gap-3 px-2 text-left md:justify-start md:px-4"
      >
        <span className="absolute inset-x-0 top-0 h-px bg-hairline-strong" aria-hidden />
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-left bg-accent"
          style={{ scaleX: fill }}
        />
        <span
          className={`font-mono text-xs transition-colors duration-500 ${active ? "text-accent" : "text-muted group-hover:text-ink"}`}
        >
          {step.step}
        </span>
        <span
          className={`hidden truncate text-[0.8125rem] transition-colors duration-500 md:block ${
            active ? "text-white" : "text-body group-hover:text-ink"
          }`}
        >
          {step.title}
        </span>
      </button>
    </li>
  );
}

function Stepper() {
  const progress = useSequenceProgress();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const { setWhatsappLift } = useFloatingUi();

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setWhatsappLift(inView ? (isMobile ? STEPPER_H.mobile : STEPPER_H.desktop) : 0);
  }, [inView, setWhatsappLift]);
  useEffect(() => () => setWhatsappLift(0), [setWhatsappLift]);

  const update = (p: number) => {
    const s = stepperSteps.find((st) => p >= st.start && p < st.end);
    setActive(s?.id ?? null);
  };
  useMotionValueEvent(progress, "change", update);
  useEffect(() => update(progress.get()), [progress]);

  const seek = (step: ProcessStep) => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    const target = top + (step.start + (step.end - step.start) * 0.3) * distance;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <nav
      ref={ref}
      aria-label="SMT process stages"
      className="pointer-events-auto absolute inset-x-0 bottom-0 h-14 border-t border-hairline bg-bg md:h-[76px]"
    >
      <ol className="container-x flex h-full">
        {stepperSteps.map((s) => (
          <StepperItem key={s.id} step={s} progress={progress} active={active === s.id} onSelect={() => seek(s)} />
        ))}
      </ol>
    </nav>
  );
}

function Overlays() {
  const progress = useSequenceProgress();
  return (
    <>
      {processSteps.map((s) => (
        <Caption key={s.id} step={s} progress={progress} />
      ))}
      <Stepper />
    </>
  );
}

export function LineSequence() {
  return (
    <div className="motion-reduce:hidden">
      <ScrollSequence
        sequence="line"
        scrollLength={600}
        portrait={{ aspect: 1.15, focusX: 0.5 }}
        label="Animation: the camera travels along the SMT assembly line, from loader to unloader"
        id="smt-line"
      >
        <Overlays />
      </ScrollSequence>
      {/* Text alternative for screen readers */}
      <ol className="sr-only" aria-label="SMT process stages">
        {processSteps.map((s) => (
          <li key={s.id}>
            {s.title}: {s.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
