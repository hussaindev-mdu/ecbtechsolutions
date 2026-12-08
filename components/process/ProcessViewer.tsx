"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { FRAMES_PER_SCENE, sceneFrameUrl } from "@/lib/frames";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { processScenes } from "@/lib/process-scenes";

/** How long each frame stays on screen, and how long the cross-fade between frames lasts. */
const FRAME_MS = 1200;
const FADE_MS = 900;
const LAST = processScenes.length - 1;
const pad = (n: number) => String(n).padStart(2, "0");
const EASE = [0.22, 1, 0.36, 1] as const;

/** Slow pan directions for the Ken-Burns zoom, alternating per scene so no two neighbours drift the same way. */
const PANS = [
  ["-1.6%", "-1%"],
  ["1.6%", "-1.2%"],
  ["-1.2%", "1.4%"],
  ["1.4%", "1%"],
] as const;

const captionList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const captionItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.65, ease: EASE } },
  exit: { opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.22 } },
};

/**
 * Full-screen viewer for the 13-scene process. Opened by "See our process" (never by scrolling).
 * Auto-plays each scene as a short cross-faded sequence, then moves to the next. Works in both themes:
 * the photo fills the screen and the panels use the theme colours.
 * Controls: previous / next, play / pause, numbered stepper, swipe, arrow keys, Esc to close.
 */
export function ProcessViewer({ initialScene = 0, onClose }: { initialScene?: number; onClose: () => void }) {
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const size = isMobile ? "mobile" : "desktop";

  const [scene, setScene] = useState(Math.min(Math.max(initialScene, 0), LAST));
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [leaving, setLeaving] = useState<{ scene: number; frame: number } | null>(null);
  const [ready, setReady] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sceneRef = useRef(scene);
  const frameRef = useRef(frame);
  sceneRef.current = scene;
  frameRef.current = frame;
  const lockUntil = useRef(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((next: number) => {
    const n = Math.min(Math.max(next, 0), LAST);
    if (n === sceneRef.current) return;
    setLeaving({ scene: sceneRef.current, frame: frameRef.current });
    setScene(n);
    setFrame(0);
    setReady(false);
  }, []);

  // Clear the "leaving" layer once its fade-out has finished.
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setLeaving(null), FADE_MS + 100);
    return () => clearTimeout(t);
  }, [leaving]);

  // Auto-play: step through the frames of the scene, then continue to the next scene.
  useEffect(() => {
    if (!playing || reduced) return;
    let step = 0;
    const id = setInterval(() => {
      step += 1;
      if (step < FRAMES_PER_SCENE) {
        setFrame(step);
      } else if (sceneRef.current < LAST) {
        go(sceneRef.current + 1);
      } else {
        setPlaying(false); // end of the last scene
      }
    }, FRAME_MS);
    return () => clearInterval(id);
  }, [playing, reduced, scene, go]);

  // Warm the cache: current scene first, then its neighbours, then the rest.
  useEffect(() => {
    const order = [...processScenes.keys()].sort((a, b) => Math.abs(a - scene) - Math.abs(b - scene));
    let cancelled = false;
    (async () => {
      for (const s of order) {
        for (let f = 0; f < FRAMES_PER_SCENE; f++) {
          if (cancelled) return;
          const img = new Image();
          img.src = sceneFrameUrl(s, f, size);
          try {
            await img.decode();
          } catch {}
        }
      }
    })();
    return () => {
      cancelled = true;
    };
    // Only restart when the screen size class changes; scenes are warmed in distance order from the opening scene.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  // Dialog behaviour: lock page scroll, focus management, keyboard, focus trap.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(sceneRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(sceneRef.current - 1);
      } else if (e.key === "Home") {
        go(0);
      } else if (e.key === "End") {
        go(LAST);
      } else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const onPointerDown = (e: React.PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(sceneRef.current + (dx < 0 ? 1 : -1));
  };
  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now < lockUntil.current || Math.abs(e.deltaY) < 30) return;
    lockUntil.current = now + 700;
    go(sceneRef.current + (e.deltaY > 0 ? 1 : -1));
  };

  const cur = processScenes[scene];
  const frames = useMemo(() => Array.from({ length: FRAMES_PER_SCENE }, (_, f) => f), []);
  const fade = reduced ? 0 : FADE_MS;

  const btn =
    "grid h-11 w-11 place-items-center rounded-full bg-black/55 text-white transition-colors duration-300 hover:bg-black/75 focus-visible:outline-offset-2";

  return (
    <motion.div
      ref={dialogRef}
      initial={reduced ? false : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Our SMT process"
      className="fixed inset-0 z-[80] flex flex-col bg-black portrait:bg-bg"
      onWheel={onWheel}
    >
      {/* ------- Stage: the photographs ------- */}
      <div
        className="relative min-h-0 flex-1 touch-pan-y overflow-hidden bg-black portrait:flex-none portrait:[height:56.25vw]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {!ready && <div aria-hidden className="absolute inset-0 animate-pulse bg-white/5" />}

        {/* Previous scene fading out */}
        {leaving && (
          <img
            key={`leave-${leaving.scene}`}
            src={sceneFrameUrl(leaving.scene, leaving.frame, size)}
            alt=""
            className="pv-leave absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Current scene: its frames cross-fade; a slow zoom adds life */}
        <div
          key={`scene-${scene}`}
          className={`absolute inset-0 ${reduced ? "" : "pv-zoom"}`}
          style={{ "--pv-x": PANS[scene % 4][0], "--pv-y": PANS[scene % 4][1] } as React.CSSProperties}
        >
          {frames.map((f) => (
            <img
              key={f}
              src={sceneFrameUrl(scene, f, size)}
              alt={f === frame ? `${cur.title}${cur.subtitle ? `: ${cur.subtitle}` : ""}` : ""}
              onLoad={f === 0 ? () => setReady(true) : undefined}
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-cover"
              style={{ opacity: f === frame ? 1 : 0, transition: `opacity ${fade}ms ease` }}
            />
          ))}
        </div>

        {/* Legibility gradients (landscape) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/45 portrait:hidden" />

        {/* Cinematic finishing: vignette, scan sweep on every scene change, animated corner brackets */}
        {!reduced && (
          <>
            <div aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.38)_100%)]" />
            <motion.div
              key={`scan-${scene}`}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#02b8ac]/25 to-transparent"
              initial={{ top: "-12%", opacity: 0 }}
              animate={{ top: "105%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
            <Brackets key={`br-${scene}`} />
          </>
        )}

        {/* Top bar */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 md:p-5">
          <div className="flex items-center gap-2.5 rounded-full bg-black/55 px-4 py-2.5 text-white backdrop-blur-md">
            {!reduced && <span aria-hidden className="pv-dot h-1.5 w-1.5 rounded-full bg-[#02b8ac]" />}
            <p className="label flex items-center">
              Our process <span className="mx-1.5 text-white/40">·</span>
              <span aria-live="polite" className="relative inline-flex overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={scene}
                    initial={reduced ? false : { y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="inline-block"
                  >
                    {pad(scene + 1)}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-1">/ {pad(processScenes.length)}</span>
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!reduced && (
              <button
                type="button"
                className={btn}
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                  </svg>
                )}
              </button>
            )}
            <button ref={closeRef} type="button" className={btn} onClick={onClose} aria-label="Close process viewer">
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>

        {/* Caption + arrows (landscape: over the photo) */}
        <div className="absolute inset-x-0 bottom-[76px] hidden items-end justify-between gap-6 px-6 pb-5 landscape:flex md:px-8">
          <Caption scene={scene} reduced={!!reduced} />
          <Arrows scene={scene} go={go} />
        </div>
      </div>

      {/* ------- Portrait: caption below the photo ------- */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-4 landscape:hidden">
        <Caption scene={scene} reduced={!!reduced} inline />
        <div className="mt-4 flex justify-end">
          <Arrows scene={scene} go={go} />
        </div>
      </div>

      {/* ------- Stepper ------- */}
      <nav
        aria-label="Process steps"
        className="relative z-10 shrink-0 border-t border-hairline bg-bg px-3 py-2.5 landscape:absolute landscape:inset-x-0 landscape:bottom-0 landscape:h-[76px] landscape:py-0 md:px-6"
      >
        <ol className="flex h-full items-stretch gap-1 landscape:gap-1.5 portrait:flex-wrap portrait:justify-center">
          {processScenes.map((s, i) => {
            const active = i === scene;
            const done = i < scene;
            return (
              <li key={s.id} className="min-w-0 landscape:flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${s.title}${s.subtitle ? `, ${s.subtitle}` : ""}`}
                  className="group flex h-full w-full flex-col justify-center gap-2 rounded-[2px] px-1 text-left portrait:h-9 portrait:w-9 portrait:items-center portrait:justify-center portrait:rounded-full portrait:border portrait:border-hairline-strong portrait:px-0 portrait:data-[active=true]:border-accent landscape:py-2"
                  data-active={active}
                >
                  <span aria-hidden className="relative block h-[3px] w-full overflow-hidden rounded-full bg-hairline-strong portrait:hidden">
                    <span
                      className={`absolute inset-0 origin-left rounded-full bg-brand-gradient ${
                        done ? "scale-x-100" : active ? (reduced ? "scale-x-100" : "pv-progress") : "scale-x-0"
                      }`}
                      style={
                        active && !reduced
                          ? { animationDuration: `${FRAMES_PER_SCENE * FRAME_MS}ms`, animationPlayState: playing ? "running" : "paused" }
                          : undefined
                      }
                    />
                  </span>
                  <span
                    className={`flex min-w-0 items-baseline gap-1.5 font-mono text-[0.6875rem] transition-colors duration-300 ${
                      active ? "text-accent" : "text-muted group-hover:text-ink"
                    }`}
                  >
                    {pad(i + 1)}
                    <span className="hidden truncate font-sans text-[0.75rem] xl:inline">{s.short}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </motion.div>
  );
}

function Brackets() {
  const c = "absolute h-7 w-7 border-[#02b8ac]/80";
  const base = { initial: { opacity: 0, scale: 1.4 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, ease: EASE } };
  return (
    <div aria-hidden className="pointer-events-none absolute inset-4 hidden md:inset-8 md:block">
      <motion.span {...base} className={`${c} left-0 top-14 border-l-2 border-t-2`} />
      <motion.span {...base} className={`${c} right-0 top-14 border-r-2 border-t-2`} />
      <motion.span {...base} className={`${c} bottom-[88px] right-0 border-b-2 border-r-2`} />
    </div>
  );
}

function Caption({ scene, reduced, inline = false }: { scene: number; reduced: boolean; inline?: boolean }) {
  const s = processScenes[scene];
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-hairline bg-surface/85 text-body shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl ${
        inline ? "w-full max-w-none p-5" : "w-[min(28rem,100%)] p-6 md:p-7"
      }`}
    >
      {/* Brand glow along the top edge */}
      <span aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-[2px]" />
      <AnimatePresence mode="wait" initial>
        <motion.div
          key={scene}
          variants={captionList}
          initial={reduced ? false : "hidden"}
          animate="show"
          exit="exit"
          className="relative min-h-[9.5rem]"
        >
          {/* Large ghost numeral */}
          <motion.span
            variants={{
              hidden: { opacity: 0, x: 24 },
              show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
              exit: { opacity: 0, transition: { duration: 0.2 } },
            }}
            aria-hidden
            className="text-brand-gradient pointer-events-none absolute -right-1 -top-3 font-mono text-[4.5rem] leading-none font-light opacity-25"
          >
            {pad(scene + 1)}
          </motion.span>
          <motion.p variants={captionItem} className="label text-accent">
            Step {pad(scene + 1)} of {pad(processScenes.length)}
          </motion.p>
          <motion.span
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
              exit: { scaleX: 0, transition: { duration: 0.15 } },
            }}
            aria-hidden
            className="bg-brand-gradient mt-3 block h-[2px] w-12 origin-left"
          />
          <motion.h2 variants={captionItem} className="mt-3 text-[1.375rem] leading-tight font-medium md:text-[1.625rem]">
            {s.title}
          </motion.h2>
          {s.subtitle && (
            <motion.p variants={captionItem} className="mt-1.5 font-mono text-[0.8125rem] tracking-[0.04em] text-teal">
              {s.subtitle}
            </motion.p>
          )}
          <motion.p variants={captionItem} className="mt-3 text-[0.9375rem] leading-relaxed">
            {s.text}
          </motion.p>
          {scene === LAST && (
            <motion.div variants={captionItem}>
              <QuoteLink icon="arrowRight" className="mt-5 !h-11">
                Get a quote
              </QuoteLink>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Arrows({ scene, go }: { scene: number; go: (n: number) => void }) {
  const base =
    "grid h-12 w-12 place-items-center rounded-full border border-hairline-strong bg-surface text-ink transition-colors duration-300 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-hairline-strong disabled:hover:text-ink";
  return (
    <div className="flex shrink-0 gap-2.5">
      <button type="button" className={base} onClick={() => go(scene - 1)} disabled={scene === 0} aria-label="Previous step">
        <Icon name="chevronLeft" size={20} />
      </button>
      <button type="button" className={base} onClick={() => go(scene + 1)} disabled={scene === LAST} aria-label="Next step">
        <Icon name="chevronRight" size={20} />
      </button>
    </div>
  );
}
