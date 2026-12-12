import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import { CallbackDialog } from '@/components/CallbackDialog';
import { ContactBar } from '@/components/ContactBar';
import { ContactProvider } from '@/components/ContactProvider';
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
    default: 'Doorstep appliance repair in Bengaluru · ₹199 inspection | NammaRepair.com',
    template: '%s | NammaRepair.com',
  },
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={instrument.variable}>
      <body>
        <ContactProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ContactBar />
          <CallbackDialog />
        </ContactProvider>
      </body>
    </html>
  );
}
