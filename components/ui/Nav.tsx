"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE } from "@/lib/motion";
import { asset } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";
import { Icon } from "./Icons";
import { QuoteLink } from "./QuoteLink";

const links = [
  { label: "PCB Design", href: "/pcb-design", match: "/pcb-design" },
  { label: "PCB Fabrication", href: "/pcb-fabrication", match: "/pcb-fabrication" },
  { label: "PCB Assembly", href: "/pcb-assembly", match: "/pcb-assembly" },
  { label: "Component Sourcing", href: "/component-sourcing", match: "/component-sourcing" },
  { label: "ESD Products", href: "/esd-products", match: "/esd-products" },
  { label: "Consumables", href: "/industrial-consumables", match: "/industrial-consumables" },
  { label: "Contact", href: "/contact", match: "/contact" },
] as const;

function Wordmark() {
  if (siteConfig.logo) {
    return (
      <Image
        src={asset(siteConfig.logo.src)}
        alt={siteConfig.name}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority
        unoptimized
        className="h-9 w-auto md:h-10"
      />
    );
  }
  return (
    <span className="flex items-center gap-2.5 font-display text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">
      <span aria-hidden className="grid h-5 w-5 place-items-center rounded-[3px] border border-accent/70">
        <span className="h-1.5 w-1.5 bg-accent" />
      </span>
      {siteConfig.name}
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setScrolled(window.scrollY > 24), []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-precise ${
        solid ? "border-hairline bg-bg" : "border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" aria-label={`${siteConfig.name}, home`} className="relative z-50">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 xl:flex">
          <ul className="flex items-center gap-6">
            {links.map((l) => {
              const active = l.match !== null && pathname === l.match;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-sm transition-colors duration-300 ${
                      active ? "text-white" : "text-body hover:text-white"
                    }`}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={`absolute -bottom-px left-0 h-px bg-accent transition-[width] duration-500 ease-precise ${
                        active ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <QuoteLink className="!h-10 !px-5 text-sm">Get a quote</QuoteLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="relative z-50 -mr-2 grid h-11 w-11 place-items-center text-ink xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-5 pb-10 pt-24 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE }}
          >
            <ul className="flex flex-col">
              {links.map((l, i) => {
                const active = l.match !== null && pathname === l.match;
                return (
                  <motion.li
                    key={l.href}
                    className="border-b border-hairline"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: DURATION.fast, ease: EASE, delay: 0.05 + i * 0.04 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-5 font-display text-2xl ${
                        active ? "text-accent" : "text-ink"
                      }`}
                    >
                      {l.label}
                      <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-auto flex flex-col gap-4">
              <QuoteLink className="w-full" icon="arrowRight" onNavigate={() => setOpen(false)}>
                Get a quote
              </QuoteLink>
              <a href={`tel:${siteConfig.phone.tel}`} className="label text-center text-body">
                {siteConfig.phone.display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
