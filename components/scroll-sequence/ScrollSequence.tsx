"use client";

import { useScroll, type MotionValue } from "framer-motion";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { getSequence, firstFrame, type SequenceName } from "@/lib/frames";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { FrameStore } from "./frame-store";

const SequenceProgressContext = createContext<MotionValue<number> | null>(null);

/** Scroll progress (0–1) of the nearest <ScrollSequence>. Use inside its children. */
export function useSequenceProgress() {
  const ctx = useContext(SequenceProgressContext);
  if (!ctx) throw new Error("useSequenceProgress must be used inside <ScrollSequence>");
  return ctx;
}

export interface ScrollSequenceProps {
  sequence: SequenceName;
  /** Pinned scroll distance in vh. */
  scrollLength: number;
  /** Optional image crossfaded in over the end of the scroll, drawn in exactly the frame's rect. */
  finalImage?: string;
  /** Progress at which the final-image crossfade starts (default 0.92 = last 8%). */
  finalFadeStart?: number;
  /**
   * "contain" (default): the whole frame is shown, centred, and never drawn larger than its native
   * pixel size, so frames are not zoomed or cropped. The page background fills any space around it.
   * "cover": the frame fills the viewport and the overflow is cropped (zooms the frame in).
   */
  fit?: "contain" | "cover";
  /** cover only: object-position X (0–1) in landscape. */
  focusX?: number;
  /** cover only: in portrait, frames sit in a top band with this width/height `aspect`, cropped at `focusX`. */
  portrait?: { aspect: number; focusX: number };
  /** Accessible description of the animation. */
  label: string;
  id?: string;
  className?: string;
  children?: ReactNode | ((progress: MotionValue<number>) => ReactNode);
}

const MAX_DPR = 2;
const BUDGET_DESKTOP = 160 * 1024 * 1024;
const BUDGET_MOBILE = 56 * 1024 * 1024;
/** Time constant (ms) for easing the drawn frame toward the scroll target. Small = tight, large = floaty. */
const SMOOTHING_MS = 70;

export function ScrollSequence({
  sequence,
  scrollLength,
  finalImage,
  finalFadeStart = 0.92,
  fit = "contain",
  focusX = 0.5,
  portrait = { aspect: 1.25, focusX: 0.5 },
  label,
  id,
  className = "",
  children,
}: ScrollSequenceProps) {
  const outerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const debugRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [debug, setDebug] = useState(false);

  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });

  useEffect(() => {
    setDebug(new URLSearchParams(window.location.search).has("debug"));
  }, []);

  useEffect(() => {
    // Wait until media queries are known; never load frames for reduced-motion users.
    if (isMobile === null || reduced === null || reduced) return;
    const canvas = canvasRef.current;
    const sticky = stickyRef.current;
    const rectEl = rectRef.current;
    const outer = outerRef.current;
    if (!canvas || !sticky || !rectEl || !outer) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const info = getSequence(sequence, isMobile ? "mobile" : "desktop");
    const frameBytes = info.width * info.height * 4;
    let dirty = true;
    const store = new FrameStore(info.urls, frameBytes, isMobile ? BUDGET_MOBILE : BUDGET_DESKTOP, () => {
      dirty = true;
    });

    // Final crossfade image
    let finalBitmap: ImageBitmap | null = null;
    let cancelled = false;
    if (finalImage) {
      fetch(finalImage)
        .then((r) => r.blob())
        .then((b) => createImageBitmap(b))
        .then((bmp) => {
          if (cancelled) bmp.close();
          else {
            finalBitmap = bmp;
            dirty = true;
          }
        })
        .catch(() => {});
    }

    // Geometry ---------------------------------------------------------------
    let rect = { x: 0, y: 0, w: 0, h: 0 };
    let fx = focusX;
    const portraitMql = window.matchMedia("(orientation: portrait)");
    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const s = sticky.getBoundingClientRect();
      const r = rectEl.getBoundingClientRect();
      canvas.width = Math.round(s.width * dpr);
      canvas.height = Math.round(s.height * dpr);
      rect = { x: (r.left - s.left) * dpr, y: (r.top - s.top) * dpr, w: r.width * dpr, h: r.height * dpr };
      fx = portraitMql.matches ? portrait.focusX : focusX;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      dirty = true;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky);
    ro.observe(rectEl);

    /** object-fit: cover of a frame-sized image into `rect`, using the frame's own aspect for every image. */
    const coverRect = () => {
      const scale = Math.max(rect.w / info.width, rect.h / info.height);
      const w = info.width * scale;
      const h = info.height * scale;
      return { x: rect.x + (rect.w - w) * fx, y: rect.y + (rect.h - h) * 0.5, w, h };
    };

    // Render loop --------------------------------------------------------------
    let raf = 0;
    let running = false;
    let current = -1;
    let lastT = 0;
    let lastDrawn = { cur: -2, fa: -1 };
    const last = info.count - 1;
    let lastDir = 1;
    let readyFlag = false;
    let shownIndex = -1;

    // Always draw one whole frame (never a blend of two), so every frame is shown at full sharpness.
    const draw = (cur: number, fa: number) => {
      const base = store.nearest(Math.round(cur));
      if (!base) return false;
      shownIndex = base.index;
      const r = coverRect();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(rect.x, rect.y, rect.w, rect.h);
      ctx.clip();
      ctx.globalAlpha = 1;
      ctx.drawImage(base.bitmap, r.x, r.y, r.w, r.h);
      if (fa > 0 && finalBitmap) {
        ctx.globalAlpha = fa;
        ctx.drawImage(finalBitmap, r.x, r.y, r.w, r.h);
      }
      ctx.restore();
      return true;
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = lastT ? Math.min(100, t - lastT) : 16;
      lastT = t;
      const p = Math.min(1, Math.max(0, scrollYProgress.get()));
      const target = p * last;
      if (current < 0) current = target;
      else {
        const k = 1 - Math.exp(-dt / SMOOTHING_MS);
        current += (target - current) * k;
        if (Math.abs(target - current) < 0.002) current = target;
      }
      const delta = target - current;
      if (Math.abs(delta) > 0.01) lastDir = delta > 0 ? 1 : -1;
      store.setFocus(Math.round(current), lastDir);

      const fa = finalImage ? Math.min(1, Math.max(0, (p - finalFadeStart) / (1 - finalFadeStart))) : 0;
      if (dirty || Math.round(current) !== Math.round(lastDrawn.cur) || fa !== lastDrawn.fa) {
        if (draw(current, fa)) {
          dirty = false;
          lastDrawn = { cur: current, fa };
          if (!readyFlag) {
            readyFlag = true;
            setReady(true);
          }
        }
      }
      if (debugRef.current) {
        debugRef.current.textContent = `progress ${p.toFixed(3)} · frame ${Math.round(current) + 1}/${info.count} · shown ${shownIndex + 1} · loaded ${Math.round(store.loadedFraction * 100)}%`;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      lastT = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Start loading near wherever the page currently is (e.g. after a reload mid-scroll).
    store.start(Math.round(Math.min(1, Math.max(0, scrollYProgress.get())) * last));

    // Only animate while the section is on (or near) screen.
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: "50% 0px",
    });
    io.observe(outer);

    return () => {
      cancelled = true;
      stop();
      io.disconnect();
      ro.disconnect();
      store.destroy();
      finalBitmap?.close();
      setReady(false);
    };
  }, [sequence, isMobile, reduced, finalImage, finalFadeStart, focusX, portrait.focusX, scrollYProgress]);

  const native = getSequence(sequence, "desktop");
  const nativeAspect = native.width / native.height;
  const contain = fit === "contain";
  const stickyStyle = {
    "--band-aspect": String(contain ? nativeAspect : portrait.aspect),
    "--frame-aspect": String(nativeAspect),
    ...(contain ? { "--frame-w": `${native.width}px` } : {}),
    "--fx-land": `${focusX * 100}%`,
    "--fx-port": `${portrait.focusX * 100}%`,
  } as CSSProperties;

  const rectClass = contain
    ? "seq-contain"
    : "absolute inset-0 portrait:inset-auto portrait:left-0 portrait:right-0 portrait:top-(--band-top) portrait:h-(--band-h)";

  return (
    <section
      ref={outerRef}
      id={id}
      aria-label={label}
      className={`relative ${className}`}
      style={{ height: `calc(${scrollLength}vh + 100svh)` }}
    >
      <div ref={stickyRef} className="seq-sticky sticky top-0 h-svh overflow-hidden" style={stickyStyle}>
        {/* Poster: the first frame, shown until the canvas has drawn. Same rect and crop as the canvas. */}
        <div ref={rectRef} className={rectClass} aria-hidden>
          <picture>
            <source media="(max-width: 767px)" srcSet={firstFrame(sequence, "mobile")} />
            {/* eslint-disable-next-line @next/next/no-img-element -- must share the exact URL the canvas loader fetches */}
            <img
              src={firstFrame(sequence, "desktop")}
              alt=""
              fetchPriority="high"
              decoding="async"
              className={`h-full w-full object-cover transition-opacity duration-500 [object-position:var(--fx-land)_50%] portrait:[object-position:var(--fx-port)_50%] ${
                ready ? "opacity-0" : "opacity-100"
              }`}
            />
          </picture>
        </div>

        <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />

        {/* Edge fades so the frame dissolves into the page background. */}
        <div className={`${rectClass} pointer-events-none`} aria-hidden>
          {contain ? (
            <>
              <div className="absolute inset-x-0 top-0 h-[10%] bg-linear-to-b from-bg to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[16%] bg-linear-to-t from-bg to-transparent" />
              <div className="absolute inset-y-0 left-0 w-[6%] bg-linear-to-r from-bg to-transparent" />
              <div className="absolute inset-y-0 right-0 w-[6%] bg-linear-to-l from-bg to-transparent" />
            </>
          ) : (
            <>
              <div className="absolute inset-x-0 top-0 hidden h-[22%] bg-linear-to-b from-bg to-transparent portrait:block" />
              <div className="absolute inset-x-0 bottom-0 h-[14%] bg-linear-to-t from-bg to-transparent portrait:h-[30%]" />
            </>
          )}
        </div>

        <SequenceProgressContext.Provider value={scrollYProgress}>
          <div className="pointer-events-none absolute inset-0">
            {typeof children === "function" ? children(scrollYProgress) : children}
          </div>
        </SequenceProgressContext.Provider>

        {debug && (
          <span
            ref={debugRef}
            className="absolute left-3 top-20 z-50 rounded bg-black/80 px-2 py-1 font-mono text-[11px] text-accent"
          />
        )}
      </div>
    </section>
  );
}
