'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';
import { DESK_NAV, NAV } from '@/lib/nav';
import { CallbackLink, WhatsAppLink } from './ContactLinks';
import { Icon } from './Icon';

// Compare paths without trailing slashes: during Vercel's background refresh the reported path can differ
// in form from the link hrefs ("/about" vs "/about/", "/index" vs "/").
const norm = (p: string | null) => (p ?? '').replace(/\/index$/, '').replace(/\/+$/, '') || '/';

export function Header() {
  const pathname = usePathname();
  const here = norm(pathname);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      {/* Desktop only: on phones the floating contact bar does this job. */}
      <div className="topbar">
        <div className="wrap topbar__inner">
          <p className="topbar__note">
            ₹199 inspection · ₹150 off your first repair · 365-day warranty on parts
          </p>
          <ul className="topbar__links">
            <li>
              <WhatsAppLink>
                <Icon name="whatsapp" className="icon icon--sm" /> WhatsApp
              </WhatsAppLink>
            </li>
            <li>
              <CallbackLink>
                <Icon name="callback" className="icon icon--sm" /> Request a callback
              </CallbackLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap site-header__inner">
        <Link className="brand" href="/" aria-label="NammaRepair.com, home">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized WebP, nothing to optimise */}
          <img src="/img/logo.webp" width={36} height={36} alt="" />
          <span className="brand__text">
            <span className="brand__name">
              <span className="brand__namma">Namma</span>Repair
            </span>
            <span className="brand__tagline">
              Doorstep appliance repair · <b>Bengaluru</b>
            </span>
          </span>
        </Link>
        <nav className="desk-nav" aria-label="Primary">
          <ul>
            {DESK_NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={norm(href) === here ? 'page' : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="header-phone" href={`tel:${site.phone.tel}`}>
          <span className="header-phone__text">
            <span className="header-phone__label">
              <Icon name="phone" className="icon icon--sm icon--filled" /> Call us
            </span>
            <span className="header-phone__number">{site.phone.display}</span>
          </span>
        </a>
        <Link className="btn btn--small header-cta" href="/request-a-visit/">
          Request a visit
        </Link>
        <button
          ref={button}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span className="visually-hidden">Menu</span>
        </button>
      </div>
      <nav id="site-nav" className="site-nav" aria-label="Main" hidden={!open}>
        <ul className="wrap">
          {NAV.map(([href, label]) => (
            <li key={href}>
              <Link href={href} aria-current={norm(href) === here ? 'page' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
