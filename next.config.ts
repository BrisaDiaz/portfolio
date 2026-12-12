import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [320, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    qualities: [75, 100],
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'camo.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'drive.google.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'www.w3.org',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
      },
      {
        protocol: 'https',
        hostname: 'i.postimg.cc',
      },
      {
        protocol: 'https',
        hostname: 'https://www.svgrepo.com',
      },
      {
        protocol: 'https',
        hostname: 'https://thesvg.org',
      },
      {
        protocol: 'https',
        hostname: 'https://cdn.worldvectorlogo.com',
      },
      {
        protocol: 'https',
        hostname: 'https://mermaid.js.org',
      },
    ],
  },
};

export default nextConfig;
