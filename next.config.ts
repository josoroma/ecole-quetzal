import type { NextConfig } from 'next'

/**
 * GitHub Pages serves the course from /<repository>/, so the deploy workflow
 * sets PAGES_BASE_PATH. Locally it is empty and the site lives at the root.
 */
const basePath = process.env.PAGES_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  // A static site: every lesson is a file written at build time, so GitHub
  // Pages can host it and a phone can keep it for offline use. `next dev`
  // refuses what a static export cannot do (server actions, revalidation).
  output: 'export',
  basePath,
  trailingSlash: true,
  // next/link adds the base path on its own; fetch() calls and the service
  // worker registration read this one.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Each edition (French at the root, Spanish under /es) has its own root
  // layout, so the 404 page for unmatched URLs is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
