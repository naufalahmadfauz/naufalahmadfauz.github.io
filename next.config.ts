import type { NextConfig } from "next";
import sizes from "./scripts/image-sizes.json";

const pagesUrl = process.env.PAGES_URL;
const basePath = pagesUrl ? new URL(pagesUrl).pathname.replace(/\/$/, "") : "";

const config: NextConfig = {
  devIndicators: false,
  output: pagesUrl ? "export" : undefined,
  trailingSlash: Boolean(pagesUrl),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: pagesUrl
    ? { ...sizes, loader: "custom", loaderFile: "./app/pages-image-loader.ts" }
    : {
        formats: ["image/avif", "image/webp"],
        // Matches the reference's AVIF encoding with the local image optimizer.
        qualities: [88],
      },
};

export default config;
