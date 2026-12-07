import type { NextConfig } from "next";
import { site } from "./src/lib/site";

// Base path comes from the root config in src/lib/site.ts (empty = served from the domain root).
const basePath = site.basePath;

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true }, // static export; images are pre-optimised WebP
  reactStrictMode: true,
};

export default config;
