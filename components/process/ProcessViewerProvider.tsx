"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

// The viewer (and its code) is only downloaded the first time someone opens it.
const ProcessViewer = dynamic(() => import("./ProcessViewer").then((m) => m.ProcessViewer), { ssr: false });

interface ProcessViewerApi {
  /** Open the viewer, optionally at a given scene (0-based). */
  open: (scene?: number) => void;
}

const Ctx = createContext<ProcessViewerApi>({ open: () => {} });

export const useProcessViewer = () => useContext(Ctx);

/**
 * Hosts the process viewer for the whole site. The viewer opens only on request (a button click or a
 * link to /#process): scrolling the page never enters it.
 */
export function ProcessViewerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; scene: number }>({ open: false, scene: 0 });
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((scene = 0) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState({ open: true, scene });
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
    if (window.location.hash === "#process") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    opener.current?.focus?.();
  }, []);

  // Support links to /#process (e.g. from other pages or bookmarks).
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#process") setState({ open: true, scene: 0 });
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  const api = useMemo(() => ({ open }), [open]);

  return (
    <Ctx.Provider value={api}>
      {children}
      {state.open && <ProcessViewer key={state.scene} initialScene={state.scene} onClose={close} />}
    </Ctx.Provider>
  );
}
