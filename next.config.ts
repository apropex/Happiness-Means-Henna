import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co.com",
        pathname: "/**", // This allows any path under i.ibb.co
      },
    ],
  },
};

export default nextConfig;
