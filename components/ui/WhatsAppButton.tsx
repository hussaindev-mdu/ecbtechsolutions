"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base-path";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import { useFloatingUi } from "./FloatingUi";
import { WhatsAppIcon } from "./Icons";

const SHOW_AFTER_MS = 1500;
const HIDE_AFTER_MS = 8000;

/** The person "pops out" of a brand-coloured circle: shoulders inside the circle, head breaking out above it. */
function PopOutAvatar({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="relative h-[128px] w-[80px] shrink-0 [perspective:700px]" aria-hidden>
      <motion.div
        className="absolute inset-0 origin-bottom [transform-style:preserve-3d]"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.55, rotateX: 40 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.6, rotateX: 30 }}
        transition={reduce ? { duration: 0.3 } : { type: "spring", stiffness: 240, damping: 15, mass: 0.9 }}
      >
        {/* circle */}
        <span className="bg-brand-gradient absolute bottom-0 left-0 h-[80px] w-[80px] rounded-full shadow-[0_18px_36px_-10px_rgba(25,194,163,0.65)] ring-[3px] ring-white" />
        {/* person: clipped to the circle at the bottom, free above it */}
        <span className="absolute bottom-0 left-0 h-[128px] w-[80px] overflow-hidden rounded-b-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static avatar */}
          <img
            src={asset("/images/whatsapp-avatar.webp")}
            alt=""
            width={300}
            height={306}
            className="absolute bottom-0 left-1/2 w-[112px] max-w-none -translate-x-1/2 drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]"
          />
        </span>
      </motion.div>
    </div>
  );
}

export function WhatsAppButton() {
  const { whatsappHidden, whatsappLift } = useFloatingUi();
  const reduce = useReducedMotion();
  const [greeting, setGreeting] = useState(false);
  /** Bumped every time the greeting is (re)shown, to restart the auto-hide timer. */
  const [showCount, setShowCount] = useState(0);
  /** Auto-greet only once per page load (it can always be replayed by hovering the button). */
  const autoGreeted = useRef(false);

  const greet = () => {
    setGreeting(true);
    setShowCount((n) => n + 1);
  };

  // Greet automatically shortly after the button becomes visible.
  useEffect(() => {
    if (whatsappHidden) {
      setGreeting(false);
      return;
    }
    if (autoGreeted.current) return;
    const show = setTimeout(() => {
      autoGreeted.current = true;
      greet();
    }, SHOW_AFTER_MS);
    return () => clearTimeout(show);
  }, [whatsappHidden]);

  useEffect(() => {
    if (!greeting) return;
    const hide = setTimeout(() => setGreeting(false), HIDE_AFTER_MS);
    return () => clearTimeout(hide);
  }, [greeting, showCount]);

  const name = siteConfig.whatsapp.agentName;

  return (
    <div
      className="fixed right-4 z-40 transition-[opacity,transform,bottom] duration-700 ease-precise md:right-6"
      style={{
        bottom: `calc(${whatsappLift}px + 1rem + env(safe-area-inset-bottom))`,
        opacity: whatsappHidden ? 0 : 1,
        transform: whatsappHidden ? "translateY(12px)" : "none",
        pointerEvents: whatsappHidden ? "none" : "auto",
      }}
      aria-hidden={whatsappHidden || undefined}
    >
      <AnimatePresence>
        {greeting && (
          <div className="absolute bottom-full right-[-12px] mb-2 flex items-end gap-2" role="status">
            <motion.div
              className="relative mb-6 w-[min(15rem,calc(100vw-8rem))]"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16, scale: 0.9 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, transition: { duration: 0.2 } }}
              transition={reduce ? { duration: 0.3 } : { type: "spring", stiffness: 260, damping: 22, delay: 0.35 }}
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setGreeting(false)}
                className="block rounded-2xl rounded-br-md bg-white px-4 py-3 text-left text-[#0b1424] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.55)]"
              >
                <span className="flex items-center gap-1.5 text-[0.9375rem] font-semibold">
                  {name ? `Hi, I'm ${name}` : "Hi there!"}
                  <motion.span
                    aria-hidden
                    className="inline-block origin-[70%_70%]"
                    animate={reduce ? undefined : { rotate: [0, 18, -10, 18, -6, 12, 0] }}
                    transition={{ duration: 1.6, delay: 0.7, repeat: 1, repeatDelay: 0.8 }}
                  >
                    👋
                  </motion.span>
                </span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-[#3b4658]">
                  Need a PCB quote or help with your BOM? Chat with us on WhatsApp.
                </span>
              </a>
              <button
                type="button"
                aria-label="Close greeting"
                onClick={() => setGreeting(false)}
                className="absolute -left-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#0b1424] text-xs text-white ring-2 ring-white"
              >
                ×
              </button>
            </motion.div>
            <PopOutAvatar reduce={reduce} />
          </div>
        )}
      </AnimatePresence>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        tabIndex={whatsappHidden ? -1 : undefined}
        onMouseEnter={greet}
        onFocus={greet}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-precise hover:scale-[1.06] focus-visible:scale-[1.06]"
      >
        {/* Idle: soft ripple + periodic nudge. Off while the greeting is open or the button is hovered. */}
        {!greeting && (
          <>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-[wa-ping_2.8s_cubic-bezier(0,0,0.2,1)_infinite] group-hover:hidden"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-[wa-ping_2.8s_cubic-bezier(0,0,0.2,1)_1.4s_infinite] group-hover:hidden"
            />
          </>
        )}
        <span className={`relative grid place-items-center ${greeting ? "" : "motion-safe:animate-[wa-nudge_7s_ease-in-out_2s_infinite] group-hover:animate-none"}`}>
          <WhatsAppIcon size={30} />
        </span>
      </a>
    </div>
  );
}
