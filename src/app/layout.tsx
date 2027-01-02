import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { CallbackDialog } from '@/components/CallbackDialog';
import { ContactBar } from '@/components/ContactBar';
import { ContactProvider } from '@/components/ContactProvider';
import { ContactTracker } from '@/components/ContactTracker';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { site } from '@/config/site';
import { OG_BASE } from '@/lib/meta';
import './globals.css';

// Downloaded at build time and served from this site: visitors make no request to Google.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'], // latin-ext carries the ₹ sign
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Doorstep appliance repair in Bengaluru · ₹299 | NammaRepair',
    template: '%s | NammaRepair',
  },
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹299 inspection, credited toward the repair if you go ahead.',
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '16x16 32x32 48x48' },
      { url: '/img/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/img/favicon-32.png?v=2', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/img/apple-touch-icon.png?v=2',
  },
  openGraph: OG_BASE,
  twitter: { card: 'summary_large_image' },
  // Google Search Console ownership check.
  verification: { google: '8imnoO8G4PmW-i-myDTnXLms_Bw_6eQ-LE_mP6R9NRI' },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  viewportFit: 'cover',
};

// Google Tag Manager containers. Tags (analytics etc.) are configured in GTM, not in this code.
// To add a container, add its ID here; don't set up the same tag in two containers, or it fires twice.
// If you add or change tags there, keep the privacy policy's analytics section accurate.
const GTM_IDS = ['GTM-K5NP789N', 'GTM-NCXHS5CW'];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body>
        {GTM_IDS.map((id) => (
          <noscript key={id}>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${id}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        ))}
        <ContactProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ContactBar />
          <CallbackDialog />
          <ContactTracker />
        </ContactProvider>
        {/* Google tags load late, so they don't slow the first seconds on phones: on the visitor's first
            tap, scroll or keypress, or 4 seconds after the page has loaded, whichever comes first.
            Until then gtag() calls and dataLayer events (contact_click) queue up and are sent once the tags load.
            gtm.start is pushed once, even with several containers: they share the dataLayer, so a second push
            would fire page views twice. */}
        <Script id="google-tags" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${site.gaId ? `gtag('config', '${site.gaId}');\n` : ''}(function () {
  var done = false, evs = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
  function load() {
    if (done) return; done = true;
    evs.forEach(function (e) { removeEventListener(e, load, true); });
    dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var srcs = ${JSON.stringify(GTM_IDS)}.map(function (id) { return 'https://www.googletagmanager.com/gtm.js?id=' + id; });
    ${site.gaId ? `srcs.push('https://www.googletagmanager.com/gtag/js?id=${site.gaId}');` : ''}
    srcs.forEach(function (src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); });
  }
  evs.forEach(function (e) { addEventListener(e, load, { capture: true, passive: true, once: true }); });
  function later() { setTimeout(load, 4000); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
})();`}
        </Script>
      </body>
    </html>
  );
}
