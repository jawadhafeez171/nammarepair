'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Area page links, shown in the footer of every page except the home page. */
export function FooterAreaLinks({ links }: { links: { href: string; label: string }[] }) {
  if (usePathname() === '/') return null;
  return links.map(({ href, label }) => (
    <li key={href}>
      <Link href={href}>{label}</Link>
    </li>
  ));
}
