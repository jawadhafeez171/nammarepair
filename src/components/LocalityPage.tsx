import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
import { localityByName, type Locality } from '@/lib/localities';
import { pageMeta } from '@/lib/meta';
import { BUSINESS_ID } from '@/lib/schema';
import { ApplianceTiles } from './ApplianceTiles';
import { Faq } from './Faq';
import { HeroVisitForm } from './HeroVisitForm';
import { HowItWorks } from './HowItWorks';
import { Icon } from './Icon';
import { Perks } from './Perks';
import { Photo } from './Photo';
import { Breadcrumbs } from './Breadcrumbs';

export function localityMeta(l: Locality): Metadata {
  return pageMeta({ path: `/${l.slug}/`, title: l.metaTitle, description: l.metaDescription });
}

export function LocalityPage({ l }: { l: Locality }) {
  const visit = `/request-a-visit/?locality=${encodeURIComponent(l.name)}`;
  // Tells search engines this page is about our repair service in this area.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Home appliance repair',
    name: `Appliance repair in ${l.name}, Bengaluru`,
    description: l.metaDescription,
    url: `${site.url}/${l.slug}/`,
    areaServed: { '@type': 'Place', name: `${l.name}, Bengaluru, Karnataka, India` },
    provider: { '@id': BUSINESS_ID },
  };

  return (
    <>
      <Breadcrumbs items={[
          { name: 'Service coverage', href: '/service-coverage/' },
          { name: l.name, href: `/${l.slug}/` },
        ]} />
      <section className="page-hero page-hero--local">
        <div className="page-hero__media">
          <Photo name={l.photo} alt={l.photoAlt} sizes="(min-width: 860px) 50vw, 100vw" eager />
        </div>
        <div className="wrap page-hero__copy">
          <h1 className="h1">Appliance repair in {l.name}</h1>
          <p className="lede">{l.lede}</p>
          <p className="city-pill">
            <Icon name="pin" /> {l.name}, Bengaluru
          </p>
          {/* Book straight from the top of the page; the area is sent with the request. */}
          <div className="page-form">
            <HeroVisitForm locality={l.name} location="locality_hero" />
          </div>
          <p className="page-form__call">
            Prefer to talk?{' '}
            <a href={`tel:${site.phone.tel}`}>
              <Icon name="phone" className="icon icon--sm icon--filled" /> Call {site.phone.display}
            </a>
          </p>
        </div>
      </section>

      <Perks />

      <section className="section" aria-labelledby="intro-h">
        <div className="wrap local-intro">
          <h2 id="intro-h" className="h2">
            {l.introHeading}
          </h2>
          {l.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section band band--white" aria-labelledby="notes-h">
        <div className="wrap">
          <h2 id="notes-h" className="h2">
            {l.notesHeading}
          </h2>
          <ul className="local-notes">
            {l.notes.map((n) => (
              <li key={n.title} className="local-note">
                <span className="local-note__icon" aria-hidden="true">
                  <Icon name={n.icon} />
                </span>
                <p className="local-note__appliance">{n.appliance}</p>
                <h3 className="local-note__title">{n.title}</h3>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="tiles-h">
        <div className="wrap">
          <h2 id="tiles-h" className="h2">
            Repair, service and cleaning in {l.name}
          </h2>
          {/* What we do here, in the words people search with; the tiles below lead to each appliance's page. */}
          <ul className="local-services">
            <li>
              <Link href="/washing-machine-repair/">Washing machine repair</Link>, servicing and automatic washing machine
              cleaning in {l.name}, for front-load and top-load machines that are not working, not spinning or not draining.
            </li>
            <li>
              <Link href="/refrigerator-repair/">Refrigerator repair</Link> and servicing in {l.name}, for fridges that are
              not cooling, icing up or leaking.
            </li>
            <li>
              <Link href="/ac-repair/">AC repair</Link>, AC servicing and AC cleaning in {l.name}, for split and window ACs.
            </li>
          </ul>
          <p className="muted">
            Looking for appliance repair near you in {l.name}? Our technician comes to your home, and most repairs are done
            on the spot.
          </p>
          <ApplianceTiles />
        </div>
      </section>

      <HowItWorks />

      <section className="section" aria-labelledby="nearby-h">
        <div className="wrap">
          <h2 id="nearby-h" className="h2">
            Also near {l.name}
          </h2>
          <ul className="chips">
            {l.nearby.map((place) => {
              const page = localityByName[place];
              return (
                <li key={place}>
                  {page ? (
                    <Link className="chip" href={`/${page.slug}/`}>
                      <Icon name="pin" className="icon icon--sm" /> {place}
                    </Link>
                  ) : (
                    <span className="chip chip--static">{place}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="muted local-nearby__note">
            Not sure we reach your street? <Link href="/service-coverage/">Check your area</Link> and we’ll confirm on
            WhatsApp.
          </p>
        </div>
      </section>

      <Faq extra={l.faqs} />

      <section className="section" aria-labelledby="book-h">
        <div className="wrap">
          <div className="panel panel--cta">
            <div>
              <h2 id="book-h" className="h2">
                Book a repair in {l.name}
              </h2>
              <p>Tell us the appliance and the issue. We’ll confirm on WhatsApp when we can visit.</p>
            </div>
            <div className="btn-row">
              <Link className="btn" href={visit}>
                Request a visit <Icon name="arrow" className="icon icon--sm" />
              </Link>
              <Link className="btn btn--ghost" href="/service-coverage/">
                <Icon name="pin" className="icon icon--sm" /> Check your area
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
