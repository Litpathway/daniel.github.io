import type { NextConfig } from 'next'

// When deploying to GitHub Pages as a project repo (not a username repo),
// the site lives at /daniel.github.io/ so all assets need that prefix.
// Set NEXT_PUBLIC_BASE_PATH='' in GitHub Pages settings if you add a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/daniel.github.io'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
