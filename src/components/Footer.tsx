import Link from 'next/link';
import { localities } from '@/lib/localities';
import { site } from '@/config/site';
import { appliances } from '@/lib/appliances';
import { CallbackLink, WhatsAppLink } from './ContactLinks';
import { Icon } from './Icon';

const QUICK: [string, string][] = [
  ['/', 'Home'],
  ['/request-a-visit/', 'Request a visit'],
  ['/service-coverage/', 'Service coverage'],
  ['/about/', 'About & contact'],
];

// Layout: a dark call-to-action strip, then a light grey body (brand and contact, quick links, repairs,
// areas), then a bottom bar with the copyright, policy link and the independence note.
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__cta">
        <div className="wrap site-footer__cta-inner">
          <div>
            <p className="site-footer__pill">
              <Icon name="home" className="icon icon--sm" /> Doorstep appliance repair in Bengaluru
            </p>
            <p className="site-footer__cta-title">Appliance repair, right at your home</p>
            <p className="site-footer__cta-text">₹299 inspection • Estimate before any work • Most repairs done on the spot</p>
          </div>
          <div className="site-footer__cta-btns">
            <a className="site-footer__btn" href={`tel:${site.phone.tel}`}>
              <Icon name="phone" className="icon icon--sm icon--filled" /> Call {site.phone.display}
            </a>
            <WhatsAppLink className="site-footer__btn site-footer__btn--wa">
              <Icon name="whatsapp" className="icon icon--sm" /> WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>

      <div className="wrap site-footer__grid">
        <div className="site-footer__about">
          <p className="site-footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized WebP */}
            <img src="/img/logo.webp" width={44} height={44} alt="" />
            <span className="site-footer__brand-text">
              <span className="site-footer__brand-name">
                <span>Namma</span>Repair
              </span>
              <span className="site-footer__brand-tag">Doorstep appliance repair</span>
            </span>
          </p>
          <p>
            Independent doorstep repair for washing machines, refrigerators and ACs across Bengaluru, with a ₹299
            inspection and an estimate before any work.
          </p>
          <ul className="site-footer__contact">
            <li>
              <Icon name="pin" className="icon icon--sm" /> We come to your home across Bengaluru.
            </li>
            <li>
              <Icon name="phone" className="icon icon--sm" /> Phone:{' '}
              <a href={`tel:${site.phone.tel}`}>
                <strong>{site.phone.display}</strong>
              </a>
            </li>
            <li>
              <Icon name="mail" className="icon icon--sm" /> Email:{' '}
              <a href={`mailto:${site.email}`}>
                <strong>{site.email}</strong>
              </a>
            </li>
          </ul>
        </div>
        <nav className="site-footer__col" aria-labelledby="f-quick">
          <p id="f-quick" className="site-footer__head">
            Quick links
          </p>
          <ul className="site-footer__links site-footer__links--chev">
            {QUICK.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>
                  <Icon name="chevron" className="icon" /> {label}
                </Link>
              </li>
            ))}
            <li>
              <CallbackLink>
                <Icon name="chevron" className="icon" /> Request a callback
              </CallbackLink>
            </li>
          </ul>
        </nav>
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
          </ul>
        </nav>
        <nav className="site-footer__col" aria-labelledby="f-areas">
          <p id="f-areas" className="site-footer__head">
            Service areas
          </p>
          {/* Area links are in every page's HTML; CSS hides them on the home page (see .site-footer__area). */}
          <ul className="site-footer__chips site-footer__area">
            {localities.map((l) => (
              <li key={l.slug}>
                <Link href={`/${l.slug}/`}>{l.name}</Link>
              </li>
            ))}
          </ul>
          <p className="site-footer__note">
            We cover all of Bengaluru. <Link href="/service-coverage/">Check your area</Link>
          </p>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <div className="wrap site-footer__bottom-inner">
          <p className="site-footer__small">
            © {new Date().getFullYear()} NammaRepair.com
            <span className="site-footer__credit">
              Website by{' '}
              <a href="https://hafeezstudio.com/" target="_blank" rel="noopener">
                Hafeez Studio
              </a>
            </span>
          </p>
          <Link className="site-footer__policy" href="/privacy-policy/">
            Privacy policy
          </Link>
          <p className="site-footer__legal">
            NammaRepair is an independent repair service. We are not an authorised service centre for any appliance brand.
          </p>
        </div>
      </div>
    </footer>
  );
}
