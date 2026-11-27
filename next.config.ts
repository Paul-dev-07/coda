import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strict mode mounts components twice in development, which leaves the
  // Sandpack live preview stuck on "loading". Production is unaffected.
  reactStrictMode: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
