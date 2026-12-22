import Link from 'next/link';
import { localities } from '@/lib/localities';
import { site } from '@/config/site';
import { appliances } from '@/lib/appliances';
import { CallbackLink, WhatsAppLink } from './ContactLinks';

const COMPANY: [string, string][] = [
  ['/request-a-visit/', 'Request a visit'],
  ['/service-coverage/', 'Service coverage'],
  ['/about/', 'About & contact'],
  ['/privacy-policy/', 'Privacy policy'],
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__about">
          <p className="site-footer__brand">
            <span>Namma</span>Repair
          </p>
          <p>
            Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. We are not an
            authorised service centre for any appliance brand.
          </p>
        </div>
        <nav className="site-footer__col" aria-labelledby="f-repairs">
          <p id="f-repairs" className="site-footer__head">
            Repairs
          </p>
          <ul className="site-footer__links">
            {appliances.map((a) => (
              <li key={a.id}>
                <Link href={`/${a.slug}/`}>{a.title}</Link>
              </li>
            ))}
            {/* Area links are in every page's HTML; CSS hides them on the home page (see .site-footer__area). */}
            {localities.map((l) => (
              <li key={l.slug} className="site-footer__area">
                <Link href={`/${l.slug}/`}>Repairs in {l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="site-footer__col" aria-labelledby="f-company">
          <p id="f-company" className="site-footer__head">
            Company
          </p>
          <ul className="site-footer__links">
            {COMPANY.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__col">
          <p className="site-footer__head">Contact</p>
          <ul className="site-footer__links">
            <li>
              <a href={`tel:${site.phone.tel}`}>Call {site.phone.display}</a>
            </li>
            <li>
              <WhatsAppLink>WhatsApp</WhatsAppLink>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <CallbackLink>Request a callback</CallbackLink>
            </li>
          </ul>
        </div>
        <p className="site-footer__small">
          © {new Date().getFullYear()} NammaRepair.com
          <span className="site-footer__credit">
            Website by{' '}
            <a href="https://hafeezstudio.com/" target="_blank" rel="noopener">
              Hafeez Studio
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
