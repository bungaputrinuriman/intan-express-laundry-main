import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: [
    '@tokoqu/cms',
    '@tokoqu/ui',
    '@tokoqu/shared',
    '@tokoqu/theme',
  ],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'api.tokoqu.id' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
