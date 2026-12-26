import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Keep the URLs the site already uses: /ac-repair/, /about/ …
  trailingSlash: true,
  poweredByHeader: false,
  // This folder is the project root (there's an unrelated package-lock.json higher up).
  turbopack: { root: process.cwd() },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 828, 1080, 1280, 1600],
    // 75 is the default; 90 is used only for the desktop hero scene, where the wall and steel show compression.
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
