import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// Used when someone adds the site to their phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NammaRepair.com',
    short_name: 'NammaRepair',
    description: 'Doorstep appliance repair in Bengaluru',
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    icons: [
      { src: '/img/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { src: '/img/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
    ],
  };
}
