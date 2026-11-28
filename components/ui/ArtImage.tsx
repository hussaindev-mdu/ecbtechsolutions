import { getImageProps } from "next/image";

/**
 * Art-directed image: serves the prepared mobile file below 768px and the desktop file above.
 * Files are the original exports and are served as-is (unoptimized) so quality is never reduced.
 */
export function ArtImage({
  desktop,
  mobile,
  width,
  height,
  alt,
  className,
  priority = false,
  sizes = "100vw",
}: {
  desktop: string;
  mobile: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const common = { alt, sizes, unoptimized: true, priority };
  const { props: mobileProps } = getImageProps({ ...common, src: mobile, width: Math.round(width / 2), height: Math.round(height / 2) });
  const { props: desktopProps } = getImageProps({ ...common, src: desktop, width, height });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileProps.src} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props */}
      <img {...desktopProps} className={className} />
    </picture>
  );
}
