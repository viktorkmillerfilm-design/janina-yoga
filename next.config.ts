import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["v1", "v2", "v3", "v4", "v5"].map((slug) => ({
      source: `/${slug}`,
      destination: `/entwuerfe/${slug}`,
      permanent: false,
    }));
  },
  cacheComponents: true,
  partialPrefetching: true,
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
