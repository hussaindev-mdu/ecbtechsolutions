import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/lib/site-config";

const W = 600;
const H = 440;
const PAD = 64;

/** Map geographic coordinates onto the panel (simple projection, fine for a small region). */
function project(lat: number, lng: number) {
  const [minLng, maxLng, minLat, maxLat] = [71.5, 81.5, 9, 20];
  return {
    x: PAD + ((lng - minLng) / (maxLng - minLng)) * (W - PAD * 2),
    y: PAD + ((maxLat - lat) / (maxLat - minLat)) * (H - PAD * 2),
  };
}

/** Label placement per city so nearby labels (Coimbatore / Kochi / Bangalore) never collide. */
const labelAt: Record<string, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  Coimbatore: { dx: 16, dy: 5, anchor: "start" },
  Kochi: { dx: -14, dy: 18, anchor: "end" },
  Bangalore: { dx: 14, dy: -10, anchor: "start" },
  Chennai: { dx: 14, dy: 5, anchor: "start" },
  Mumbai: { dx: 0, dy: -18, anchor: "middle" },
};

export function Presence() {
  const cities = siteConfig.cities.map((c) => ({ ...c, ...project(c.lat, c.lng) }));
  const hq = cities.find((c) => "hq" in c && c.hq)!;
  const others = cities.filter((c) => c !== hq);

  return (
    <section id="reach" aria-labelledby="reach-title" className="relative border-t border-hairline py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="reach-title"
            label="Our reach"
            title="Based in Coimbatore, serving clients across India."
            intro="Our main customers are in these cities, supported by one team that handles design, fabrication, assembly and sourcing."
          />
          <Reveal delay={0.08}>
            <ul className="mt-9 flex flex-wrap gap-2.5">
              {cities.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center gap-2.5 rounded-full border border-hairline-strong bg-surface/60 px-4 py-2.5 text-sm text-ink"
                >
                  <span
                    aria-hidden
                    className={`h-2 w-2 rounded-full ${"hq" in c && c.hq ? "bg-brand-gradient" : "bg-teal"}`}
                  />
                  {c.name}
                  {"hq" in c && c.hq && <span className="label text-muted">HQ</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`Map of customer cities: ${cities.map((c) => c.name).join(", ")}`}
              className="block h-auto w-full"
            >
              <defs>
                <linearGradient id="reach-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--brand-from)" />
                  <stop offset="100%" stopColor="var(--brand-to)" />
                </linearGradient>
                <pattern id="reach-dots" width="26" height="26" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1.1" className="fill-hairline-strong" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="url(#reach-dots)" opacity="0.7" />

              {/* Routes from Coimbatore */}
              {others.map((c) => {
                const mx = (hq.x + c.x) / 2;
                const my = (hq.y + c.y) / 2;
                const dx = c.x - hq.x;
                const dy = c.y - hq.y;
                const len = Math.hypot(dx, dy) || 1;
                const bend = Math.min(60, len * 0.28);
                const cx = mx - (dy / len) * bend;
                const cy = my + (dx / len) * bend;
                return (
                  <path
                    key={c.name}
                    d={`M ${hq.x} ${hq.y} Q ${cx} ${cy} ${c.x} ${c.y}`}
                    fill="none"
                    stroke="url(#reach-line)"
                    strokeWidth="1.4"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                    opacity="0.85"
                    className="motion-safe:animate-[reach-flow_2.4s_linear_infinite]"
                  />
                );
              })}

              {/* Cities */}
              {cities.map((c) => {
                const isHq = c === hq;
                const l = labelAt[c.name] ?? { dx: 14, dy: 5, anchor: "start" as const };
                return (
                  <g key={c.name}>
                    {isHq && (
                      <circle cx={c.x} cy={c.y} r="9" className="fill-accent/25 motion-safe:animate-[wa-ping_2.8s_ease-out_infinite]" style={{ transformOrigin: `${c.x}px ${c.y}px` }} />
                    )}
                    <circle cx={c.x} cy={c.y} r={isHq ? 7 : 5} fill={isHq ? "url(#reach-line)" : "var(--color-surface)"} stroke={isHq ? "none" : "var(--color-teal)"} strokeWidth="2" />
                    <text
                      x={c.x + l.dx}
                      y={c.y + l.dy}
                      textAnchor={l.anchor}
                      className="fill-ink font-mono text-[13px] tracking-[0.06em]"
                      style={{ fontWeight: isHq ? 600 : 400 }}
                    >
                      {c.name.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
