import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["@google-cloud/firestore"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
