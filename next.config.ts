import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep route URLs aligned with canonical URLs and sitemap entries.
  trailingSlash: true,
  reactCompiler: true,

  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "192.168.1.3",
    "192.168.1.7",
  ],
};

export default nextConfig;
