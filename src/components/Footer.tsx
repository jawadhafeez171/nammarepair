import Link from 'next/link';
import { NAV } from '@/lib/nav';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="site-footer__brand">NammaRepair.com</p>
        <p>
          Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. We are not an
          authorised service centre for any appliance brand.
        </p>
        <ul className="site-footer__links">
          {NAV.slice(1).map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
        <p className="site-footer__small">© {new Date().getFullYear()} NammaRepair.com</p>
      </div>
    </footer>
  );
}
