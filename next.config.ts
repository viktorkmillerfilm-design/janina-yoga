import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoBase = "/janina-yoga";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isProd
    ? {
        basePath: repoBase,
        assetPrefix: repoBase,
      }
    : {}),
  // cacheComponents / partialPrefetching enable PPR, which cannot be used with output: 'export'
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
