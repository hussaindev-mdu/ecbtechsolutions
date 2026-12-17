/* eslint-disable @next/next/no-img-element -- static brand/product images, served as-is */
import { asset } from "@/lib/base-path";

/**
 * Image with optional per-theme versions.
 * `src` is used in the dark theme; `srcLight` (optional) in the light theme.
 * The default (dark) theme image keeps any fetchPriority; the light one does not, so only one is preloaded.
 * Until the client supplies theme-specific images, leave `srcLight` out and the same image is used for both.
 */
export function ThemedImage({
  src,
  srcLight,
  alt,
  className = "",
  ...rest
}: {
  src: string;
  srcLight?: string;
  alt: string;
  className?: string;
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className">) {
  if (!srcLight || srcLight === src) {
    return <img src={asset(src)} alt={alt} className={className} {...rest} />;
  }
  return (
    <>
      <img src={asset(src)} alt={alt} className={`themed-img-dark ${className}`} {...rest} />
      <img src={asset(srcLight)} alt={alt} className={`themed-img-light ${className}`} {...rest} fetchPriority={undefined} />
    </>
  );
}
