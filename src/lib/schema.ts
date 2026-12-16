// Structured data (JSON-LD) that describes NammaRepair as a business, for search engines.
// Service-area business: no street address is published, only the city.
// Add your Google Business Profile URL to `sameAs` once it's live.
import { site } from '@/config/site';
import { localities } from './localities';

export const BUSINESS_ID = `${site.url}/#business`;

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': BUSINESS_ID,
  name: 'NammaRepair',
  alternateName: 'NammaRepair.com',
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead.',
  url: `${site.url}/`,
  telephone: site.phone.tel,
  email: site.email,
  logo: `${site.url}/img/icon-512.png`,
  image: `${site.url}/img/og-image.jpg`,
  priceRange: '₹199 inspection',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Bengaluru' },
    ...localities.map((l) => ({ '@type': 'Place', name: `${l.name}, Bengaluru` })),
  ],
  knowsAbout: ['Washing machine repair', 'Refrigerator repair', 'AC repair', 'AC service'],
  sameAs: [] as string[],
};

/** Breadcrumb trail for search results: Home › … › this page. */
export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.href, site.url).href,
    })),
  };
}
