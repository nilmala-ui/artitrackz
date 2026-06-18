import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Steam serves CS2 assets from several CDNs (akamai + steamstatic),
    // and collection/crate icons land on different hostnames than skin
    // images. Wildcards cover the family so next/image never throws on
    // a hostname mismatch. Safe — these are all read-only image CDNs.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.steamstatic.com"
      },
      {
        protocol: "https",
        hostname: "steamstatic.com"
      },
      {
        protocol: "https",
        hostname: "**.akamaihd.net"
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com"
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com"
      }
    ]
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts", "framer-motion"]
  }
};

export default nextConfig;
