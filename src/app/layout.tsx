import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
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
const instrument = Instrument_Sans({
  subsets: ['latin', 'latin-ext'], // latin-ext carries the ₹ sign
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Doorstep appliance repair in Bengaluru · ₹199 | NammaRepair',
    template: '%s | NammaRepair',
  },
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/img/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/img/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/img/apple-touch-icon.png',
  },
  openGraph: OG_BASE,
  twitter: { card: 'summary_large_image' },
  // Google Search Console ownership check.
  verification: { google: '8imnoO8G4PmW-i-myDTnXLms_Bw_6eQ-LE_mP6R9NRI' },
};

export const viewport: Viewport = {
  themeColor: '#FAF7F0',
  viewportFit: 'cover',
};

// Google Tag Manager containers. Tags (analytics etc.) are configured in GTM, not in this code.
// To add a container, add its ID here; don't set up the same tag in two containers, or it fires twice.
// If you add or change tags there, keep the privacy policy's analytics section accurate.
const GTM_IDS = ['GTM-K5NP789N', 'GTM-NCXHS5CW'];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={instrument.variable}>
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
        {/* The snippet as supplied, plus the standard gtm.start event so GTM's page-view triggers fire.
            Pushed once, even with several containers: they share the dataLayer, so a second push would fire page views twice. */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        {GTM_IDS.map((id) => (
          <Script key={id} src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
        ))}
        {site.gaId && (
          <>
            {/* Google Analytics 4: page views, plus contact_click events sent from lib/track.ts. */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga-config" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){dataLayer.push(arguments);};
gtag('js', new Date());
gtag('config', '${site.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
