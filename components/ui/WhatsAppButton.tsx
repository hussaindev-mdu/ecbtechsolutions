"use client";

import { whatsappHref } from "@/lib/site-config";
import { useFloatingUi } from "./FloatingUi";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppButton() {
  const { whatsappHidden, whatsappLift } = useFloatingUi();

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
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        tabIndex={whatsappHidden ? -1 : undefined}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-precise hover:scale-[1.06] focus-visible:scale-[1.06]"
      >
        <WhatsAppIcon size={30} />
        <span
          role="tooltip"
          className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-[3px] border border-hairline bg-surface px-3 py-2 text-xs text-ink opacity-0 transition-[opacity,transform] duration-300 ease-precise group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
        >
          Chat with us
        </span>
      </a>
    </div>
  );
}
