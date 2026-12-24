import type { NextConfig } from "next";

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
    unoptimized: true,
  },
};

export default nextConfig;