import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Line icons for categories, tiles and UI. Keep the stroke style consistent when adding new ones. */
export const icons = {
  chip: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 3.5v3M12 3.5v3M15 3.5v3M9 17.5v3M12 17.5v3M15 17.5v3M3.5 9h3M3.5 12h3M3.5 15h3M17.5 9h3M17.5 12h3M17.5 15h3" />
    </>
  ),
  passives: (
    <>
      <path d="M2.5 7h3l1-2 2 4 2-4 2 4 1-2h3" />
      <path d="M2.5 17h7M14.5 17h7M10 13.5v7M14 13.5v7" />
    </>
  ),
  connector: (
    <>
      <rect x="3.5" y="8.5" width="17" height="7" rx="1" />
      <path d="M7 8.5V5M10.33 8.5V5M13.67 8.5V5M17 8.5V5" />
      <path d="M7 12h0M10.33 12h0M13.67 12h0M17 12h0" strokeWidth={2.2} />
      <path d="M8 15.5v3h8v-3" />
    </>
  ),
  diode: (
    <>
      <path d="M2.5 7h5M13.5 7h3" />
      <path d="M7.5 3.5v7l6-3.5-6-3.5zM13.5 3.5v7" />
      <circle cx="12" cy="17" r="4.5" />
      <path d="M10.5 14.5v5M10.5 17l3-2.2M10.5 17l3 2.2M13.5 19.2l-.2-1.1M13.5 19.2l-1.1.2" />
    </>
  ),
  power: (
    <>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <path d="M12.8 7 9.5 12.5h4.5L11 17.5" />
    </>
  ),
  led: (
    <>
      <path d="M9 14V9a3 3 0 0 1 6 0v5" />
      <path d="M7.5 14h9M10 14v6.5M14 14v4.5" />
      <path d="M4 6.5 5.8 7.6M20 6.5l-1.8 1.1M12 2v1.6" />
    </>
  ),
  sensor: (
    <>
      <circle cx="12" cy="13" r="2" />
      <path d="M8.5 9.5a5 5 0 0 0 0 7M15.5 9.5a5 5 0 0 1 0 7M5.7 6.7a9 9 0 0 0 0 12.6M18.3 6.7a9 9 0 0 1 0 12.6" />
    </>
  ),
  crystal: (
    <>
      <rect x="5.5" y="7.5" width="13" height="9" rx="4.5" />
      <path d="M8.5 12c.8-1.6 1.6-1.6 2.4 0s1.6 1.6 2.4 0 1.6-1.6 2.4 0" />
      <path d="M9 16.5v4M15 16.5v4" />
    </>
  ),
  mat: (
    <>
      <path d="M6 7.5h14l-2 9H4z" />
      <path d="M8.5 7.5 7 16.5M13 7.5l-1.5 9M17.3 7.5l-1.6 9" opacity={0.6} />
      <path d="M4 16.5v2h14v-2" />
    </>
  ),
  strap: (
    <>
      <ellipse cx="7.5" cy="12" rx="4" ry="5.5" />
      <path d="M11.4 11c3 0 3.5 3 6 3h1.5" />
      <path d="M19 12v4M21 13v2" />
    </>
  ),
  bin: (
    <>
      <path d="M3.5 8.5h17l-1.5 11h-14z" />
      <path d="M6 8.5 7.5 4.5h9L18 8.5" />
      <path d="M9 13h6" />
    </>
  ),
  bag: (
    <>
      <path d="M5.5 5.5h13v15h-13z" />
      <path d="M5.5 8.5h13" />
      <path d="M9 13.5l2 2 4-4" opacity={0.75} />
    </>
  ),
  ionizer: (
    <>
      <rect x="3.5" y="4.5" width="12" height="15" rx="1.5" />
      <circle cx="9.5" cy="12" r="3.5" />
      <path d="M9.5 8.5v7M6 12h7" opacity={0.6} />
      <path d="M18.5 8.5h2M18 12h3M18.5 15.5h2" />
    </>
  ),
  garment: (
    <>
      <path d="M9 3.5 4 6.5l1.5 4L7.5 10v10.5h9V10l2 .5 1.5-4-5-3a3 3 0 0 1-6 0z" />
      <path d="M12 9v11.5" opacity={0.6} />
    </>
  ),
  tools: (
    <>
      <path d="M7 3.5 9 14l-2 1L5 4.5z" />
      <path d="M8 14.5 9.2 20.5" />
      <path d="M15.5 3.5h3v4l-1.5 1-1.5-1z" />
      <path d="M17 8.5v12" />
    </>
  ),
  partner: (
    <>
      <circle cx="9" cy="12" r="5.5" />
      <circle cx="15" cy="12" r="5.5" />
    </>
  ),
  inspect: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
      <path d="m8 10.5 1.8 1.8L13.2 9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12.5" r="8" />
      <path d="M12 8v4.5l3 2" />
      <path d="M10 2.5h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  arrowRight: <path d="M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5" />,
  arrowDown: <path d="M12 4.5v15M6.5 14l5.5 5.5 5.5-5.5" />,
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  upload: (
    <>
      <path d="M12 15.5v-11M7.5 9 12 4.5 16.5 9" />
      <path d="M4.5 15v4.5h15V15" />
    </>
  ),
  file: (
    <>
      <path d="M6.5 3.5h7l4 4v13h-11z" />
      <path d="M13.5 3.5v4h4" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4 6.5 8 6.5 8-6.5" />
    </>
  ),
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...rest }: IconProps & { name: IconName }) {
  return <Svg {...rest}>{icons[name]}</Svg>;
}

export function WhatsAppIcon({ size = 28, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false" {...rest}>
      <path
        fill="currentColor"
        d="M16.004 3C8.832 3 3.004 8.828 3.004 16c0 2.29.6 4.528 1.74 6.5L3 29l6.68-1.712A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.172 29 16S23.176 3 16.004 3zm0 23.62c-1.98 0-3.92-.532-5.612-1.536l-.4-.24-3.964 1.016 1.06-3.86-.26-.4A10.56 10.56 0 0 1 5.38 16c0-5.86 4.768-10.624 10.624-10.624S26.62 10.14 26.62 16 21.86 26.62 16.004 26.62zm5.828-7.956c-.32-.16-1.892-.932-2.184-1.04-.296-.108-.508-.16-.724.16-.212.32-.832 1.04-1.02 1.256-.188.212-.376.24-.696.08-.32-.16-1.352-.5-2.576-1.592-.952-.848-1.596-1.896-1.784-2.216-.188-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.188.212-.32.32-.532.108-.212.052-.4-.028-.56-.08-.16-.724-1.744-.992-2.388-.26-.628-.528-.54-.724-.552l-.616-.012c-.212 0-.56.08-.852.4-.292.32-1.116 1.092-1.116 2.66s1.144 3.084 1.304 3.296c.16.212 2.252 3.44 5.456 4.824.764.328 1.36.524 1.824.672.768.244 1.464.208 2.016.128.616-.092 1.892-.772 2.16-1.52.268-.744.268-1.384.188-1.52-.08-.132-.292-.212-.612-.372z"
      />
    </svg>
  );
}
