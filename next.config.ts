import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        hostname: 'ecommerce.routemisr.com',
        pathname: '/Route-Academy-products/*'
      }
    ]
  }
};

export default nextConfig;
