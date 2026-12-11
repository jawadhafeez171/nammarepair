'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/nav';
import { Icon } from './Icon';

export function Header() {
  const pathname = usePathname();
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
              <Link href={href} aria-current={href === pathname ? 'page' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
