/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
  basePath: process.env.NODE_ENV === 'production' ? '' : '',
  trailingSlash: true,
}

module.exports = nextConfig
