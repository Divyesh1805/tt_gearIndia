import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Allow Cheerio scraper in server-side routes
  serverExternalPackages: ['cheerio'],
};

export default nextConfig;
