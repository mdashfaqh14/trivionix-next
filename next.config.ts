import type { NextConfig } from "next";

/**
 * Static export so the site can be hosted on GitHub Pages.
 * The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/trivionix-next (the repo name), because a
 * project site lives at https://<user>.github.io/<repo>/. Locally it is empty, so dev is unchanged.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
