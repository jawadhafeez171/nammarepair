import Link from 'next/link';
import { ApplianceTiles } from '@/components/ApplianceTiles';
import { Faq } from '@/components/Faq';
import { HowItWorks } from '@/components/HowItWorks';
import { Icon } from '@/components/Icon';
import { isXmas, Offer } from '@/components/Offer';
import { Perks } from '@/components/Perks';
import { Photo } from '@/components/Photo';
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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      <section className="home-hero">
        <div className="home-hero__media">
          <Photo
            name="homepage-hero"
            alt="Illustration: appliance technician with a tool bag"
            sizes="(min-width: 860px) 50vw, 62vw"
            eager
          />
        </div>
        <div className="wrap home-hero__copy">
          <h1 className="h1 home-hero__title">
            Doorstep appliance repair, <span className="underline">Bengaluru</span>
          </h1>
          <p className="lede">Independent repair service for your washing machine, refrigerator and AC.</p>
          <Offer variant="offer--hero" />
          {/* Phones only: on desktop the sticky header carries this button. */}
          <Link className={`btn home-hero__cta${isXmas() ? ' xmas-cta' : ''}`} href="/request-a-visit/">
            Request a visit <Icon name="arrow" className="icon icon--sm" />
          </Link>
        </div>
      </section>

      <Perks />

      <section className="section section--tight" aria-labelledby="tiles-h">
        <div className="wrap">
          <h2 id="tiles-h" className="h2">
            What needs fixing?
          </h2>
          <ApplianceTiles />
        </div>
      </section>

      <HowItWorks />

      <section className="section" aria-labelledby="areas-h">
        <div className="wrap">
          <h2 id="areas-h" className="h2">
            We come to you, all over Bengaluru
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
