import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { NAV } from '@/lib/nav';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV.map(([href]) => ({ url: new URL(href, site.url).href }));
}
