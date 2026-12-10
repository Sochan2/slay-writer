import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray ~/pnpm-lock.yaml otherwise makes Turbopack
  // resolve modules (e.g. tailwindcss) from the wrong directory.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
