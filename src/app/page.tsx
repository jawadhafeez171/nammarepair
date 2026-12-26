import Link from 'next/link';
import { getImageProps } from 'next/image';
import { ApplianceTiles } from '@/components/ApplianceTiles';
import { Faq } from '@/components/Faq';
import { HowItWorks } from '@/components/HowItWorks';
import { HowWeWork } from '@/components/HowWeWork';
import { Icon, type IconName } from '@/components/Icon';
import { HeroVisitForm } from '@/components/HeroVisitForm';
import { SlotsNote } from '@/components/Offer';
import { Perks } from '@/components/Perks';
import { pageMeta } from '@/lib/meta';
import { businessJsonLd } from '@/lib/schema';
import { site } from '@/config/site';

// Refresh every 10 minutes so the seasonal offer card switches off on time (see components/Offer.tsx).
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

// Hero photo: technician beside the fridge, washer and AC. Phones: a banner above the text; small laptops: bottom-right.
// Wide screens (1200px+) get a wider room scene with a gap between the appliances and the technician for the booking card.
const HERO_ALT = 'Illustration: smiling technician giving a thumbs-up beside a refrigerator, washing machine and wall AC';
const HERO_DESK_MEDIA = '(min-width: 1200px)';
const HERO_TALL_MEDIA = '(max-width: 599.98px)';
const HERO_PHONE_MEDIA = '(min-width: 600px) and (max-width: 859.98px)';
const { props: heroImg } = getImageProps({
  src: '/img/homepage-hero-tech-1914.webp', width: 1914, height: 822, alt: '',
  sizes: '(min-width: 860px) min(82vw, 1000px), 100vw', loading: 'eager', fetchPriority: 'high',
});
const { props: heroDesk } = getImageProps({
  src: '/img/homepage-hero-room-1774.webp', width: 1774, height: 887, alt: '',
  sizes: '1120px', quality: 90, loading: 'eager', fetchPriority: 'high',
});
// Phones: a tall version of the same room scene (wall above for the text, floor below for the booking card).
const { props: heroTall } = getImageProps({
  src: '/img/homepage-hero-room-tall-1080.webp', width: 1080, height: 1920, alt: '',
  sizes: '100vw', loading: 'eager', fetchPriority: 'high',
});
// Large phones and small tablets: a crop of the same room scene (washer, fridge, AC and the technician), as a short banner.
const { props: heroPhone } = getImageProps({
  src: '/img/homepage-hero-room-1200.webp', width: 1200, height: 598, alt: '',
  sizes: '100vw', loading: 'eager', fetchPriority: 'high',
});

// Hero: quick links to each appliance page, and three short trust points (all true for NammaRepair).
const HERO_APPS: [string, IconName, string][] = [
  ['/washing-machine-repair/', 'washer', 'Washer'],
  ['/refrigerator-repair/', 'fridge', 'Fridge'],
  ['/ac-repair/', 'ac', 'AC'],
];
const HERO_POINTS: [IconName, string][] = [
  ['search', '₹199 inspection'],
  ['estimate', 'Estimate first'],
  ['home', 'Repair at home'],
];

export default function Home() {
  // Start the hero image download from the <head>, before the browser reaches the <img> (it is the LCP element).
  // Preloads are split by media query so each screen downloads only its own hero image (React hoists these into <head>).
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      {/* Offers ticker: a slim line straight under the header. */}
      <Perks />
      <section className="home-hero">
        <div className="home-hero__media">
          <link rel="preload" as="image" imageSrcSet={heroDesk.srcSet} imageSizes={heroDesk.sizes} media={HERO_DESK_MEDIA} fetchPriority="high" />
          <link rel="preload" as="image" imageSrcSet={heroImg.srcSet} imageSizes={heroImg.sizes} media="(min-width: 860px) and (max-width: 1199.98px)" fetchPriority="high" />
          <link rel="preload" as="image" imageSrcSet={heroTall.srcSet} imageSizes={heroTall.sizes} media={HERO_TALL_MEDIA} fetchPriority="high" />
          <link rel="preload" as="image" imageSrcSet={heroPhone.srcSet} imageSizes={heroPhone.sizes} media={HERO_PHONE_MEDIA} fetchPriority="high" />
          <picture>
            <source media={HERO_DESK_MEDIA} srcSet={heroDesk.srcSet} sizes={heroDesk.sizes} width={1774} height={887} />
            <source media={HERO_TALL_MEDIA} srcSet={heroTall.srcSet} sizes={heroTall.sizes} width={1080} height={1920} />
            <source media={HERO_PHONE_MEDIA} srcSet={heroPhone.srcSet} sizes={heroPhone.sizes} width={1200} height={598} />
            <img {...heroImg} alt={HERO_ALT} />
          </picture>
        </div>
        <div className="wrap home-hero__copy">
          {/* On phones the text sits on the wall at the top of the picture; this block reserves that space. */}
          <div className="home-hero__text">
            <p className="home-hero__eyebrow">Doorstep repair in Bengaluru</p>
            <h1 className="h1 home-hero__title">
              Appliance repair <span className="home-hero__accent">at your doorstep</span>
            </h1>
            <p className="lede">
              Our technician comes to your home and repairs it on the spot. No need to carry it anywhere.
            </p>
          </div>
          {/* The booking card: the visit form. */}
          <div className="hero-offer">
            {/* Phones: the slots note rides in the card (the one below is hidden there) to save a row. */}
            <SlotsNote className="slots--card" />
            <HeroVisitForm />
          </div>
          {/* Quick links and trust points: under the booking card on phones, in the text column on wide screens. */}
          <div className="hero-quick">
            <p className="home-hero__ask" id="hero-apps-h">
              What needs fixing?
            </p>
            <ul className="hero-apps" aria-labelledby="hero-apps-h">
              {HERO_APPS.map(([href, icon, label]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="hero-apps__icon">
                      <Icon name={icon} />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="hero-points">
              {HERO_POINTS.map(([icon, label]) => (
                <li key={label}>
                  <Icon name={icon} className="icon icon--sm" /> {label}
                </li>
              ))}
            </ul>
          </div>
          <SlotsNote />
        </div>
      </section>

      <section className="section section--tight band band--white" aria-labelledby="tiles-h">
        <div className="wrap">
          <h2 id="tiles-h" className="h2">
            What needs fixing?
          </h2>
          <ApplianceTiles />
        </div>
      </section>

      <HowWeWork />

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
