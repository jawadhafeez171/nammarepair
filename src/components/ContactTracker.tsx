'use client';

import { useEffect } from 'react';
import { locationOf, trackContact } from '@/lib/track';

/** One listener for the whole site: counts clicks on any tel:, WhatsApp or mailto: link, wherever it is. */
export function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) trackContact('call', locationOf(link));
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackContact('whatsapp', locationOf(link));
      else if (href.startsWith('mailto:')) trackContact('email', locationOf(link));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
