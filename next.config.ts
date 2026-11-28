import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Frames and stills are final assets. Cache them hard so scrubbing back and
    // forth never re-requests a frame. If you ever replace frames, rename the
    // folder (e.g. /frames/pcb-v2) to bust caches.
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/frames/:path*", headers: longCache },
      { source: "/finished.webp", headers: longCache },
      { source: "/line-exploded.webp", headers: longCache },
      { source: "/line-exploded-mobile.webp", headers: longCache },
    ];
  },
};

export default nextConfig;
