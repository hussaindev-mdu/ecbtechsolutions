"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { ScrollSequence, useSequenceProgress } from "@/components/scroll-sequence/ScrollSequence";
import { useRangeFade } from "@/components/scroll-sequence/useRangeFade";
import { seekToStep } from "@/components/process/seek";
import { Button } from "@/components/ui/Button";
import { useFloatingUi } from "@/components/ui/FloatingUi";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { asset } from "@/lib/base-path";
import { finishedImage } from "@/lib/frames";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { siteConfig } from "@/lib/site-config";

const PORTRAIT = { aspect: 1.4, focusX: 0.88 };
const TAGS = ["PCB Assembly", "Components", "ESD Products"];

/** Overlay slot: lower-left in landscape (the board sits on the right), below the board in portrait. */
const slotClass =
  "absolute left-0 right-0 container-x bottom-[12svh] portrait:bottom-auto portrait:top-[calc(var(--band-bottom)+0.25rem)]";
const textWidth = "max-w-[min(31vw,27rem)] portrait:max-w-xl";

function Overlay({ progress, start, end, children }: { progress: MotionValue<number>; start: number; end: number; children: ReactNode }) {
  const { opacity, y, pointerEvents, visibility } = useRangeFade(progress, start, end, 0.04);
  return (
    <motion.div className={slotClass} style={{ opacity, y, pointerEvents, visibility }}>
      <div className={textWidth}>{children}</div>
    </motion.div>
  );
}

export function Intro({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <>
      <p className="label text-accent">
        {siteConfig.name} · Coimbatore{siteConfig.foundedYear ? ` · Since ${siteConfig.foundedYear}` : ""}
      </p>
      <H className="mt-4 max-w-[17ch] text-[2.125rem] leading-[1.04] min-[400px]:text-[2.375rem] font-medium md:max-w-[22ch] md:text-[clamp(2.375rem,3.2vw,3.25rem)]">
        PCB assembly, from prototype to mass production.
      </H>
      <p className="mt-4 max-w-2xl text-base leading-relaxed md:mt-5 md:text-lg">
        SMT assembly, component procurement and ESD solutions under one roof.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
        <QuoteLink icon="arrowRight" className="max-[400px]:!px-4">
          Get a quote
        </QuoteLink>
        <Button
          type="button"
          variant="secondary"
          className="max-[400px]:!px-4"
          onClick={() => {
            if (!seekToStep()) window.location.assign(asset("/#process"));
          }}
        >
          See our process
        </Button>
      </div>
    </>
  );
}

function Tags() {
  return (
    <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-ink md:mt-6">
      {TAGS.map((t, i) => (
        <span key={t} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />}
          {t}
        </span>
      ))}
    </p>
  );
}

/** Shows the WhatsApp button only after the first 30% of the hero pin. */
export function WhatsAppGate() {
  const progress = useSequenceProgress();
  const { setWhatsappHidden } = useFloatingUi();
  useMotionValueEvent(progress, "change", (p) => setWhatsappHidden(p < 0.3));
  useEffect(() => {
    setWhatsappHidden(progress.get() < 0.3);
  }, [progress, setWhatsappHidden]);
  return null;
}

function ScrollHint({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.05], [1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      aria-hidden
      className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 portrait:hidden"
    >
      <span className="label text-muted">Scroll</span>
      <span className="relative block h-10 w-px overflow-hidden bg-hairline">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-[hint_1.8s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-accent" />
      </span>
    </motion.div>
  );
}

function HeroOverlays() {
  const progress = useSequenceProgress();
  return (
    <>
      {/* Keeps the transparent nav legible over the floating components. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-bg/80 to-transparent" />
      {/* Legibility wash on the left in landscape only. */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-[46%] bg-linear-to-r from-bg/75 via-bg/30 to-transparent portrait:hidden"
      />
      <Overlay progress={progress} start={0} end={0.3}>
        <Intro />
      </Overlay>
      <Overlay progress={progress} start={0.3} end={0.7}>
        <p className="label text-accent">SMT assembly</p>
        <h2 className="mt-4 text-[2rem] leading-[1.06] font-medium md:text-[clamp(2rem,2.9vw,2.875rem)]">
          Every component, placed with precision.
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed md:text-lg">
          Surface-mount assembly on our own SMT line, from first prototypes to full production runs.
        </p>
      </Overlay>
      <Overlay progress={progress} start={0.7} end={1}>
        <p className="label text-accent">One partner</p>
        <h2 className="mt-4 text-[2rem] leading-[1.06] font-medium md:text-[clamp(2rem,2.9vw,2.875rem)]">
          From components to finished boards.
        </h2>
        <Tags />
      </Overlay>
      <ScrollHint progress={progress} />
      <WhatsAppGate />
    </>
  );
}

/** Reduced-motion hero: the finished board, no pin, no frame loading. */
function StaticHero() {
  return (
    <section
      aria-label="EMS Solutions India"
      className="seq-sticky relative hidden min-h-svh motion-reduce:block"
      style={{ "--band-aspect": String(PORTRAIT.aspect) } as CSSProperties}
    >
      <div className="absolute inset-0 portrait:inset-auto portrait:left-0 portrait:right-0 portrait:top-(--band-top) portrait:h-(--band-h)">
        {/* eslint-disable-next-line @next/next/no-img-element -- hidden for most users; lazy so it only loads when shown */}
        <img
          src={finishedImage}
          alt="Assembled printed circuit board with blue edge lighting"
          loading="lazy"
          className="h-full w-full object-cover portrait:object-[88%_50%]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-[46%] bg-linear-to-r from-bg/75 via-bg/30 to-transparent portrait:hidden"
      />
      <div className={`${slotClass} portrait:pb-12`}>
        <div className={textWidth}>
          <Intro />
          <Tags />
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const { setWhatsappHidden } = useFloatingUi();
  useEffect(() => {
    if (reduced) setWhatsappHidden(false);
  }, [reduced, setWhatsappHidden]);

  return (
    <>
      <div className="motion-reduce:hidden">
        <ScrollSequence
          sequence="pcb"
          scrollLength={220}
          finalImage={finishedImage}
          finalFadeStart={0.92}
          portrait={PORTRAIT}
          label="Animation: electronic components settle onto a bare circuit board until it is fully assembled"
        >
          {reduced === false || reduced === null ? <HeroOverlays /> : null}
        </ScrollSequence>
      </div>
      <StaticHero />
    </>
  );
}
