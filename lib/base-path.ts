/**
 * Path prefix when the site is served from a sub-folder (GitHub Pages: /<repo>).
 * Empty on Vercel or a custom domain. Set by next.config.ts from PAGES_BASE_PATH.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public file path (frames, images) with the base path. next/link adds it automatically. */
export const asset = (path: string) => (path.startsWith("/") ? `${basePath}${path}` : path);
