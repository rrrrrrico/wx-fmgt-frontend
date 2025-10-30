/** @type {import('next').NextConfig} */
const nextTranslate = require('next-translate-plugin')

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    unoptimized: true,
  },
  // Enable standalone output for Docker
  output: 'standalone',
}

module.exports = nextTranslate(nextConfig)

