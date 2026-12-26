import type { NextConfig } from "next";
import { SIZES } from "./lib/image-sizes.mjs";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  // Local preview only: lets a phone on the same Wi-Fi load the dev site.
  allowedDevOrigins: ["192.168.1.*"],
  // Local preview only: hides the round "N" button. Errors still show in the log.
  devIndicators: false,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: SIZES.slice(0, 1),
    deviceSizes: [...SIZES.slice(1), 1920],
  },
};

export default nextConfig;