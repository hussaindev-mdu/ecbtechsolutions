"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE } from "@/lib/motion";
import { asset } from "@/lib/base-path";
import { isServicePath, serviceGroups, services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { Icon } from "./Icons";
import { QuoteLink } from "./QuoteLink";
import { ThemedImage } from "./ThemedImage";
import { ThemeToggle } from "./ThemeToggle";

function Wordmark() {
  if (siteConfig.logo) {
    return (
      <ThemedImage
        src={siteConfig.logo.src}
        srcLight={siteConfig.logo.srcLight}
        alt={siteConfig.name}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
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

const linkClass = (active: boolean) =>
  `relative py-2 text-sm transition-colors duration-300 ${active ? "text-ink" : "text-body hover:text-ink"}`;

function ActiveBar({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`bg-brand-gradient absolute -bottom-px left-0 h-px transition-[width] duration-500 ease-precise ${
        active ? "w-full" : "w-0"
      }`}
    />
  );
}

/** Services dropdown: opens on hover, click, or keyboard. Disclosure pattern (button + list of links). */
/** Services mega menu: grouped links on the left, a live photo preview of the hovered service on the right. */
function MegaPanel() {
  const [hover, setHover] = useState(0);
  const cur = services[hover];
  let n = -1;
  return (
    <div className="grid overflow-hidden rounded-2xl border border-hairline-strong bg-surface shadow-[0_40px_90px_-30px_rgba(2,9,20,0.55)] md:grid-cols-[1fr_19rem]">
      <div className="p-3">
        <div className="grid gap-x-2 sm:grid-cols-2">
          {serviceGroups.map((g) => (
            <div key={g.id}>
              <p className="label px-3.5 pt-3 pb-2 text-muted">{g.title}</p>
              <ul>
                {services
                  .filter((s) => s.group === g.id)
                  .map((s) => {
                    n += 1;
                    const idx = services.indexOf(s);
                    return (
                      <motion.li
                        key={s.href}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.03 * n, duration: 0.3, ease: EASE }}
                      >
                        <Link
                          href={s.href}
                          onMouseEnter={() => setHover(idx)}
                          onFocus={() => setHover(idx)}
                          className="group relative flex items-start gap-3.5 rounded-xl p-3"
                        >
                          {hover === idx && (
                            <motion.span
                              layoutId="mega-hl"
                              aria-hidden
                              className="absolute inset-0 rounded-xl bg-surface-2"
                              transition={{ type: "spring", stiffness: 500, damping: 40 }}
                            />
                          )}
                          <span
                            className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                              hover === idx ? "border-accent bg-accent/10 text-accent" : "border-hairline-strong text-teal"
                            }`}
                          >
                            <Icon name={s.icon} size={19} />
                          </span>
                          <span className="relative min-w-0">
                            <span className="block text-[0.9375rem] leading-tight font-medium text-ink">{s.name}</span>
                            <span className="mt-1 line-clamp-2 block text-[0.8125rem] leading-snug text-muted">{s.text}</span>
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Link
        href={cur.href}
        tabIndex={-1}
        aria-hidden
        className="group hidden flex-col border-l border-hairline bg-surface-2/50 p-4 md:flex"
      >
        <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-bg ring-1 ring-hairline">
          <AnimatePresence initial={false}>
            <motion.img
              key={cur.href}
              src={asset(cur.image)}
              alt=""
              style={{ objectPosition: cur.position }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </AnimatePresence>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={cur.href}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mt-4 block px-1"
          >
            <span className="block font-display text-[1.0625rem] font-medium text-ink">{cur.name}</span>
            <span className="mt-1.5 line-clamp-3 block text-[0.8125rem] leading-snug text-muted">{cur.text}</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent">
              Explore <Icon name="arrowRight" size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </motion.span>
        </AnimatePresence>
      </Link>

      <div className="flex items-center justify-between border-t border-hairline bg-surface-2/60 px-6 py-3.5 md:col-span-2">
        <p className="label text-muted">Design · Fabrication · Assembly · 3D printing · Sourcing</p>
        <Link
          href="/services"
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
        >
          All services
          <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

function ServicesMenu({ active }: { active: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openNow = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={rootRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`${linkClass(active || open)} flex items-center gap-1.5`}
      >
        Services
        <Icon
          name="chevronRight"
          size={14}
          className={`transition-transform duration-300 ease-precise ${open ? "-rotate-90" : "rotate-90"}`}
        />
        <ActiveBar active={active} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            className="absolute left-1/2 top-full z-50 w-[min(62rem,94vw)] -translate-x-1/2 pt-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <MegaPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setScrolled(window.scrollY > 24), []);
  useEffect(() => {
    setOpen(false);
    setMobileServices(false);
  }, [pathname]);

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
  const onHome = pathname === "/";
  const onAbout = pathname.replace(/\/$/, "") === "/about";
  const onServices = isServicePath(pathname);
  const onContact = pathname.replace(/\/$/, "") === "/contact";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-precise ${
        solid
          ? "border-hairline bg-bg"
          : "border-transparent bg-transparent in-data-[theme=light]:border-hairline in-data-[theme=light]:bg-bg"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-16 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]" aria-label="Main">
        <Link href="/" aria-label={`${siteConfig.name}, home`} className="relative z-50 justify-self-start">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
            <li>
              <Link href="/" aria-current={onHome ? "page" : undefined} className={linkClass(onHome)}>
                Home
                <ActiveBar active={onHome} />
              </Link>
            </li>
            <ServicesMenu active={onServices} />
            <li>
              <Link href="/about" aria-current={onAbout ? "page" : undefined} className={linkClass(onAbout)}>
                About
                <ActiveBar active={onAbout} />
              </Link>
            </li>
            <li>
              <Link href="/contact" aria-current={onContact ? "page" : undefined} className={linkClass(onContact)}>
                Contact
                <ActiveBar active={onContact} />
              </Link>
            </li>
        </ul>

        <div className="hidden items-center justify-self-end gap-3 lg:flex">
          <ThemeToggle />
          <QuoteLink className="!h-10 !px-5 text-sm">Get a quote</QuoteLink>
        </div>

        <div className="relative z-50 flex items-center gap-1 lg:hidden">
          <ThemeToggle className="ts-sm" />
          <button
            ref={menuButtonRef}
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-5 pb-10 pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE }}
          >
            <ul className="flex flex-col">
              <li className="border-b border-hairline">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  aria-current={onHome ? "page" : undefined}
                  className={`flex items-center justify-between py-5 font-display text-2xl ${onHome ? "text-accent" : "text-ink"}`}
                >
                  Home
                </Link>
              </li>
              <li className="border-b border-hairline">
                <button
                  type="button"
                  aria-expanded={mobileServices}
                  aria-controls="mobile-services"
                  onClick={() => setMobileServices((v) => !v)}
                  className={`flex w-full items-center justify-between py-5 font-display text-2xl ${
                    onServices ? "text-accent" : "text-ink"
                  }`}
                >
                  Services
                  <Icon
                    name="chevronRight"
                    size={20}
                    className={`transition-transform duration-300 ${mobileServices ? "-rotate-90" : "rotate-90"}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServices && (
                    <motion.ul
                      id="mobile-services"
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      {services.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-4 py-3.5 text-body hover:text-ink"
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-hairline-strong text-teal">
                              <Icon name={s.icon} size={18} />
                            </span>
                            <span className="text-[1.0625rem]">{s.name}</span>
                          </Link>
                        </li>
                      ))}
                      <li className="pb-4 pt-1">
                        <Link href="/services" onClick={() => setOpen(false)} className="label text-accent">
                          All services →
                        </Link>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
              <li className="border-b border-hairline">
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  aria-current={onAbout ? "page" : undefined}
                  className={`flex items-center justify-between py-5 font-display text-2xl ${onAbout ? "text-accent" : "text-ink"}`}
                >
                  About
                </Link>
              </li>
              <li className="border-b border-hairline">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  aria-current={onContact ? "page" : undefined}
                  className={`flex items-center justify-between py-5 font-display text-2xl ${onContact ? "text-accent" : "text-ink"}`}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-auto flex flex-col gap-4 pt-10">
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
