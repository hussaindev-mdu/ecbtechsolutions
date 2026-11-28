"use client";

import { useEffect } from "react";
import { LineSequence } from "@/components/process/LineSequence";
import { useFloatingUi } from "@/components/ui/FloatingUi";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { Intro, WhatsAppGate } from "./Hero";

/**
 * Home page hero built on the SMT line flythrough (same sequence, captions and
 * stepper). The company intro replaces the first caption.
 */
export function LineHero() {
  const reduced = usePrefersReducedMotion();
  const { setWhatsappHidden } = useFloatingUi();
  useEffect(() => {
    if (reduced) setWhatsappHidden(false);
  }, [reduced, setWhatsappHidden]);

  return (
    <>
      <LineSequence id="process" intro={<Intro />} whatsappGate={reduced ? null : <WhatsAppGate />} />
      {/* Reduced motion: no pinned animation, just the intro. The static line image and stage list follow. */}
      <section aria-label="EMS Solutions India" className="hidden pt-36 pb-16 motion-reduce:block">
        <div className="container-x max-w-2xl">
          <Intro />
        </div>
      </section>
    </>
  );
}
