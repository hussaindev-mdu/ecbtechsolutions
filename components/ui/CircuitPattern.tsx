/** Faint circuit-trace line art for section backgrounds. Use sparingly. */
export function CircuitPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute select-none text-white ${className}`}
      viewBox="0 0 600 400"
      fill="none"
      aria-hidden
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.07">
        <path d="M0 60h140l40 40h160l30-30h230" />
        <path d="M0 140h90l30 30h120l50 50h310" />
        <path d="M60 400V300l40-40h120l30-30V120" />
        <path d="M600 300H470l-40 40H300l-30 30v30" />
        <path d="M380 0v60l-30 30v80l40 40h210" />
        <path d="M200 400v-50l25-25h95" />
      </g>
      <g fill="currentColor" opacity="0.12">
        <circle cx="140" cy="60" r="3" />
        <circle cx="340" cy="100" r="3" />
        <circle cx="240" cy="170" r="3" />
        <circle cx="250" cy="230" r="3" />
        <circle cx="430" cy="340" r="3" />
        <circle cx="350" cy="170" r="3" />
        <circle cx="320" cy="325" r="3" />
      </g>
    </svg>
  );
}
