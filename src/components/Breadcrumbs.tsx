import Link from 'next/link';
import { breadcrumbJsonLd } from '@/lib/schema';

export type Crumb = { name: string; href: string };

/** Visible trail plus matching BreadcrumbList data. Home is added automatically; the last item is this page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ name: 'Home', href: '/' }, ...items];
  return (
    <nav className="wrap crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((c, i) =>
          i < trail.length - 1 ? (
            <li key={c.href}>
              <Link href={c.href}>{c.name}</Link>
            </li>
          ) : (
            <li key={c.href} aria-current="page">
              {c.name}
            </li>
          )
        )}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(trail)) }} />
    </nav>
  );
}
