import Link from 'next/link';
import { getImageProps } from 'next/image';
import { preload } from 'react-dom';
import { ApplianceTiles } from '@/components/ApplianceTiles';
import { Faq } from '@/components/Faq';
import { HowItWorks } from '@/components/HowItWorks';
import { Icon } from '@/components/Icon';
import { isXmas, Offer, SlotsNote } from '@/components/Offer';
import { Perks } from '@/components/Perks';
import { pageMeta } from '@/lib/meta';
import { businessJsonLd } from '@/lib/schema';
import { site } from '@/config/site';

// Refresh every 10 minutes so the Christmas offer card switches off on time (see components/Offer.tsx).
export const revalidate = 600;

export const metadata = pageMeta({
  path: '/',
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead.',
});

// Tells Google the site's name, so results show "NammaRepair" above the title instead of the domain.
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'NammaRepair',
  alternateName: ['NammaRepair.com', 'Namma Repair'],
  url: `${site.url}/`,
};

// The room scene (fridge, washer under the window, AC) fills the hero on every screen.
const { props: heroImg } = getImageProps({
  src: '/img/homepage-hero-room-1122.webp', width: 1122, height: 1402, alt: '',
  sizes: '(min-width: 860px) 660px, 150vw', loading: 'eager', fetchPriority: 'high',
});

export default function Home() {
  // Start the hero image download from the <head>, before the browser reaches the <img> (it is the LCP element).
  preload(heroImg.src, { as: 'image', imageSrcSet: heroImg.srcSet, imageSizes: heroImg.sizes, fetchPriority: 'high' });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      <section className="home-hero">
        <div className="home-hero__media">
          <img {...heroImg} alt="Illustration: technician with a tool bag beside a washing machine, refrigerator and wall AC" />
        </div>
        <div className="wrap home-hero__copy">
          <p className="home-hero__place">
            <Icon name="pin" className="icon icon--sm" /> Bengaluru
          </p>
          <h1 className="h1 home-hero__title">
            Expert Appliance Repair at Your <span className="underline">Doorstep</span>
          </h1>
          <p className="lede">Get your washing machine, fridge or AC repaired at home in Bengaluru.</p>
          <Offer variant="offer--hero" />
          {/* Phones only: on desktop the sticky header carries this button. */}
          <Link className={`btn home-hero__cta${isXmas() ? ' xmas-cta' : ''}`} href="/request-a-visit/">
            Book a technician <Icon name="arrow" className="icon icon--sm" />
          </Link>
          <SlotsNote />
        </div>
      </section>

      <Perks />

      <section className="section section--tight band band--white" aria-labelledby="tiles-h">
        <div className="wrap">
          <h2 id="tiles-h" className="h2">
            What needs fixing?
          </h2>
          <ApplianceTiles />
        </div>
      </section>

      <HowItWorks />

      <section className="section band band--petrol" aria-labelledby="areas-h">
        <div className="wrap">
          <h2 id="areas-h" className="h2">
            <Icon name="pin" className="icon band__icon" /> We come to you, all over <span className="band__place">Bengaluru</span>
          </h2>
          <p className="muted">
            Doorstep AC, fridge and washing machine repair across the city. Share your locality or PIN code when you request
            a visit.
          </p>
        </div>
      </section>

      <Faq />

      <section className="section" aria-labelledby="next-h">
        <div className="wrap">
          <div className="panel panel--cta">
            <div>
              <h2 id="next-h" className="h2">
                Tell us what’s wrong
              </h2>
              <p>
                Pick your appliance and the issue, add your locality, and continue on WhatsApp. We’ll confirm the visit in
                chat.
              </p>
            </div>
            <div className="btn-row">
              <Link className="btn" href="/request-a-visit/">
                Request a visit <Icon name="arrow" className="icon icon--sm" />
              </Link>
              <Link className="btn btn--ghost" href="/service-coverage/">
                <Icon name="pin" className="icon icon--sm" /> Check your area
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
