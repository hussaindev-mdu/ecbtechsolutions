/**
 * Circuit-trace line art for section backgrounds. With `live` (default), bright signal pulses travel
 * along the traces and the vias blink, like current flowing through a board. Pure SVG: no JavaScript.
 * Hidden motion respects prefers-reduced-motion (see .cp-live in globals.css).
 */
const TRACES = [
  "M0 60h140l40 40h160l30-30h230",
  "M0 140h90l30 30h120l50 50h310",
  "M60 400V300l40-40h120l30-30V120",
  "M600 300H470l-40 40H300l-30 30v30",
  "M380 0v60l-30 30v80l40 40h210",
  "M200 400v-50l25-25h95",
];
const VIAS: [number, number][] = [
  [140, 60],
  [340, 100],
  [240, 170],
  [250, 230],
  [430, 340],
  [350, 170],
  [320, 325],
];

export function CircuitPattern({ className = "", live = true }: { className?: string; live?: boolean }) {
  return (
    <svg
      className={`pointer-events-none absolute select-none text-ink ${className}`}
      viewBox="0 0 600 400"
      fill="none"
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id="cp-pulse">
          <stop offset="0" stopColor="#7fe9ff" />
          <stop offset="0.35" stopColor="var(--brand-to, #02b8ac)" />
          <stop offset="1" stopColor="var(--brand-to, #02b8ac)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="currentColor" strokeWidth="1" opacity="0.08">
        {TRACES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="currentColor" opacity="0.14">
        {VIAS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
        ))}
      </g>

      {live && (
        <g className="cp-live">
          {/* Current flowing along the traces */}
          <g stroke="var(--brand-to, #02b8ac)" strokeWidth="1.2" strokeLinecap="round" opacity="0.45">
            {TRACES.map((d, i) => (
              <path key={d} d={d} pathLength={100} strokeDasharray="6 94" className="cp-flow" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${5 + (i % 3)}s` }} />
            ))}
          </g>
          {/* Glowing signal heads */}
          {TRACES.map((d, i) => (
            <circle key={d} r="5" fill="url(#cp-pulse)">
              <animateMotion dur={`${5 + (i % 3)}s`} begin={`${-i * 1.3}s`} repeatCount="indefinite" path={d} />
            </circle>
          ))}
          {/* Vias blink as signals pass */}
          <g fill="var(--brand-to, #02b8ac)">
            {VIAS.map(([x, y], i) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="cp-via" style={{ animationDelay: `${i * 0.55}s` }} />
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}
