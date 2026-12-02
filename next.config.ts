import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/ecosystem',
        destination: '/ventures/',
        permanent: true,
      },
      {
        source: '/ecosystem/',
        destination: '/ventures/',
        permanent: true,
      },
      {
        source: '/journal',
        destination: '/intelligence/',
        permanent: true,
      },
      {
        source: '/journal/',
        destination: '/intelligence/',
        permanent: true,
      },
      {
        source: '/journal/:slug',
        destination: '/intelligence/:slug/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
