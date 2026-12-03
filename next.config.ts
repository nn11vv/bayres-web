import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      // Coveta Fumà dejó de ser zona propia: es un barrio de El Campello.
      {
        source: "/:locale(es|en)/zonas/coveta-fuma",
        destination: "/:locale/zonas/el-campello",
        permanent: true,
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["react-intersection-observer"],
  },
};

export default nextConfig;
