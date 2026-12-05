import type { NextConfig } from "next";

/**
 * Two build targets:
 * - Default (Vercel / Node): full Next.js server, API route, headers and redirects.
 * - GitHub Pages (`npm run build:pages`, sets GITHUB_PAGES=true): static export to /out,
 *   served from PAGES_BASE_PATH (default "/<repo>"). No server: headers/redirects/API are unavailable.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isPages
    ? {
        output: "export",
        basePath: basePath || undefined,
        trailingSlash: true,
        images: { unoptimized: true },
        // The API route is set aside during this build, which breaks type files a running dev
        // server may have generated. Types are checked separately (`npm run typecheck`, CI step).
        typescript: { ignoreBuildErrors: true },
      }
    : {
        async headers() {
          // Frames and stills are final assets. Cache them hard so scrubbing back and
          // forth never re-requests a frame. Frame folders are versioned (/frames-v3/...):
          // whenever frames change, use a new folder name and update the manifest so no browser shows stale frames.
          const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
          return [
            { source: "/frames-v3/:path*", headers: longCache },
            { source: "/finished.png", headers: longCache },
          ];
        },
        async redirects() {
          // The process page was folded into the home page hero.
          return [{ source: "/process", destination: "/#process", permanent: true }];
        },
      }),
};

export default nextConfig;
