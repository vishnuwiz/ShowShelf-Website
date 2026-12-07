import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH=/ShowShelf-Website when hosting on a GitHub Pages project URL.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true }, // static export; images are pre-optimised WebP
  reactStrictMode: true,
};

export default config;
