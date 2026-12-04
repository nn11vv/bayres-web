import type { NextConfig } from "next";
import { serviceRouteAliases, unavailableServiceRedirects } from "./lib/constants";

const serviceAliases = serviceRouteAliases();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // Clip files are versioned (-v1, -v2…): safe to cache forever.
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async rewrites() {
    return {
      // Descriptive service URLs (/es/persianas-alicante…) are served by the
      // existing app/[locale]/servicios/[slug] route.
      beforeFiles: serviceAliases.map(({ publicPath, internalPath }) => ({
        source: publicPath,
        destination: internalPath,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // Old service URLs -> descriptive ones. Redirects match the incoming
      // URL only, so the rewrite above can't loop back into them.
      ...serviceAliases.map(({ publicPath, internalPath }) => ({
        source: internalPath,
        destination: publicPath,
        statusCode: 301,
      })),
      // Hidden services (available: false) -> /servicios hub.
      ...unavailableServiceRedirects().map(({ source, destination }) => ({
        source,
        destination,
        statusCode: 301,
      })),
      // Coveta Fumà dejó de ser zona propia: es un barrio de El Campello.
      {
        source: "/:locale(es|en)/zonas/coveta-fuma",
        destination: "/:locale/zonas/el-campello",
        statusCode: 301,
      },
      // "Bussot" -> "Busot" (official spelling); old slug kept alive.
      {
        source: "/:locale(es|en)/zonas/bussot",
        destination: "/:locale/zonas/busot",
        statusCode: 301,
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["react-intersection-observer"],
  },
};

export default nextConfig;
