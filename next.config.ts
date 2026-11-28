import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Frames and stills are final assets. Cache them hard so scrubbing back and
    // forth never re-requests a frame. Frame folders are versioned (/frames-v2/...):
    // whenever frames change, use a new folder name and update the manifest so no browser shows stale frames.
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/frames-v2/:path*", headers: longCache },
      { source: "/finished.png", headers: longCache },
      { source: "/line-exploded.png", headers: longCache },
    ];
  },
  async redirects() {
    // The process page was folded into the home page hero.
    return [{ source: "/process", destination: "/#process", permanent: true }];
  },
};

export default nextConfig;
