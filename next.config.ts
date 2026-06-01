import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static export for GitHub Pages
  output: 'export',
  // GitHub Pages serves from root for username.github.io repos
  trailingSlash: true,
  images: {
    // next/image optimisation requires a server; use unoptimized for static export
    unoptimized: true,
  },
}

export default nextConfig
