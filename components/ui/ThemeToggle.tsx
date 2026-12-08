"use client";

import { useRef } from "react";
import { useTheme } from "@/lib/hooks";

/**
 * Light / dark switch with a 3D flipping knob: the knob lifts toward the viewer, flips on its axis
 * (moon face <-> sun face) and slides across the track, while the page colours cross-fade.
 * All motion is CSS (see `.ts-*` in globals.css) and is switched off for reduced-motion users.
 * The choice is saved in localStorage and applied before first paint by the script in layout.tsx.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const ref = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";

    // Cross-fade the page colours for a moment, and pop the knob toward the viewer during the flip.
    root.classList.add("theme-anim");
    ref.current?.setAttribute("data-flip", "1");
    window.setTimeout(() => {
      root.classList.remove("theme-anim");
      ref.current?.removeAttribute("data-flip");
    }, 950);

    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ems-theme", next);
    } catch {}
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark theme"
      title="Switch theme"
      onClick={toggle}
      className={`ts ${className}`}
    >
      <span aria-hidden className="ts-track">
        {/* Dark-theme scenery: stars. Light-theme scenery: clouds. Swapped with CSS. */}
        <span className="ts-stars">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="ts-clouds">
          <i />
          <i />
        </span>
      </span>

      <span aria-hidden className="ts-mover">
        <span className="ts-lift">
          <span className="ts-knob">
            {/* Front face: sun (light theme). Back face: moon (dark theme). Pure CSS: no SVG ids to clash. */}
            <span className="ts-face ts-sun" />
            <span className="ts-face ts-moon">
              <i />
              <i />
              <i />
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
