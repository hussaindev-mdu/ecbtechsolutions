"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface FloatingUiState {
  /** Hide the floating WhatsApp button (home hero, first 30%). */
  whatsappHidden: boolean;
  setWhatsappHidden: (v: boolean) => void;
  /** Extra bottom offset in px (process stepper). */
  whatsappLift: number;
  setWhatsappLift: (v: number) => void;
}

const FloatingUiContext = createContext<FloatingUiState | null>(null);

export function FloatingUiProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Home starts hidden so the button never flashes in over the hero before it is allowed.
  const [whatsappHidden, setWhatsappHidden] = useState(pathname === "/");
  const [whatsappLift, setWhatsappLift] = useState(0);

  useEffect(() => {
    setWhatsappHidden(pathname === "/");
    setWhatsappLift(0);
  }, [pathname]);

  const value = useMemo(
    () => ({ whatsappHidden, setWhatsappHidden, whatsappLift, setWhatsappLift }),
    [whatsappHidden, whatsappLift],
  );
  return <FloatingUiContext.Provider value={value}>{children}</FloatingUiContext.Provider>;
}

export function useFloatingUi() {
  const ctx = useContext(FloatingUiContext);
  if (!ctx) throw new Error("useFloatingUi must be used inside <FloatingUiProvider>");
  return ctx;
}
