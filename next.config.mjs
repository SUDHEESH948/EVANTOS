import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Keep hot-reload chunks separate from the static export build.
export default function nextConfig(phase) {
  return {
  ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: '.next-dev' } : { output: 'export' }),
  images: { unoptimized: true, remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] }
  };
}
