import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { localities } from '@/lib/localities';
import { NAV } from '@/lib/nav';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAV.map(([href]) => href), ...localities.map((l) => `/${l.slug}/`)];
  return paths.map((href) => ({ url: new URL(href, site.url).href }));
}
