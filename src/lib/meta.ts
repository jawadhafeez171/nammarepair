import type { Metadata } from 'next';

// Next.js replaces (doesn't merge) openGraph per page, so every page repeats the shared fields.
export const OG_BASE = {
  type: 'website',
  siteName: 'NammaRepair.com',
  locale: 'en_IN',
  images: [
    {
      url: '/img/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'NammaRepair: washing machine, fridge and AC repair in Bengaluru. ₹199 doorstep inspection, credited toward repair.',
    },
  ],
} satisfies Metadata['openGraph'];

/** Per-page metadata with matching Open Graph fields and canonical URL. */
export function pageMeta({ path, title, description }: { path: string; title?: string; description: string }): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { ...OG_BASE, url: path, description, ...(title ? { title: `${title} | NammaRepair.com` } : {}) },
  };
}
