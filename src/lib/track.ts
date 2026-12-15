// Click tracking. Each Call or WhatsApp click:
//   1. pushes { event: 'contact_click', contact_method, click_location } to the GTM dataLayer,
//   2. sends a 'contact_click' event to Google Analytics (when site.gaId is set),
//   3. asks our server to send a Telegram alert (/api/contact-ping).
// No personal details are sent: only which button, where it was and on which page.

import { site } from '@/config/site';

export type ContactMethod = 'call' | 'whatsapp' | 'email';

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void };

export function trackContact(method: ContactMethod, location: string) {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'contact_click',
    contact_method: method,
    click_location: location,
    page_path: window.location.pathname,
  });
  // Google Analytics (loaded in the layout when site.gaId is set).
  if (site.gaId) w.gtag?.('event', 'contact_click', { contact_method: method, click_location: location });
  // Telegram alert. keepalive lets it finish even as the phone app or WhatsApp opens.
  fetch('/api/contact-ping', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ method, location, path: window.location.pathname }),
    keepalive: true,
  }).catch(() => {});
}

/** Names the part of the page a link sits in, for the click_location field. */
export function locationOf(el: Element): string {
  if (el.closest('.topbar')) return 'top_strip';
  if (el.closest('.site-header')) return 'header';
  if (el.closest('.contact-bar')) return 'contact_bar';
  if (el.closest('.site-footer')) return 'footer';
  if (el.closest('.dialog')) return 'callback_dialog';
  if (el.closest('.page-hero, .app-hero, .home-hero')) return 'page_hero';
  return 'page_body';
}
