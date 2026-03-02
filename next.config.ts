import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      // Za produkciju: zamijeni hostname s domenom tvog Strapija (npr. cms.kolmix.ba)
      {
        protocol: "https",
        hostname: "cms.kolmix.ba",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
