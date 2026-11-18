import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/portfolio.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
