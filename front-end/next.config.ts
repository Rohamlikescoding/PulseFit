import type { NextConfig } from "next";

/**
 * Static export (client-side rendering only) so the app can be hosted on GitHub Pages.
 * Project pages live under /<repo-name>, so the base path is configurable:
 *   NEXT_PUBLIC_BASE_PATH=/my-repo npm run build
 * Defaults: "" in dev, "/PulseFit" in production builds.
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/PulseFit" : "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["recharts"],
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
