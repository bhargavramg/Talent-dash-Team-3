import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Type checking is done separately via `npx tsc --noEmit`.
    // Skipped during build to avoid OOM in low-memory environments.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
