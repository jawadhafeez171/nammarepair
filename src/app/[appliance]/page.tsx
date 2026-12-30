// Washing machine, refrigerator and AC landing pages: /washing-machine-repair/ etc.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ApplianceTiles } from '@/components/ApplianceTiles';
import { Faq } from '@/components/Faq';
import { HeroVisitForm } from '@/components/HeroVisitForm';
import { HowItWorks } from '@/components/HowItWorks';
import { Icon } from '@/components/Icon';
import { Perks } from '@/components/Perks';
import { Photo } from '@/components/Photo';
import { appliances, bySlug, issuesFor, visitHref } from '@/lib/appliances';
import { pageMeta } from '@/lib/meta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const dynamicParams = false;

export function generateStaticParams() {
  return appliances.map((a) => ({ appliance: a.slug }));
}

type Props = { params: Promise<{ appliance: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = bySlug[(await params).appliance];
  if (!a) return {};
  return pageMeta({ path: `/${a.slug}/`, title: a.metaTitle, description: a.metaDescription });
}

export default async function AppliancePage({ params }: Props) {
  const a = bySlug[(await params).appliance];
  if (!a) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: a.title, href: `/${a.slug}/` }]} />
      <section className="app-hero">
        <div className="app-hero__media">
          <Photo name={a.image} alt={a.imageAlt} sizes="(min-width: 860px) 55vw, 100vw" eager />
        </div>
        <div className="app-hero__panel">
          <h1 className="h1">
            {a.title} <span className="app-hero__city">in Bengaluru</span>
          </h1>
          <p className="lede">{a.lede}</p>
          {/* Book straight from the top of the page: the appliance is already known, so only the number is asked. */}
          <div className="page-form">
            <HeroVisitForm appliance={a.id} location="appliance_hero" />
          </div>
        </div>
      </section>

      <Perks />

      <section className="section section--tight band band--white" aria-labelledby="issues-h">
        <div className="wrap">
          <h2 id="issues-h" className="h2">
            Common issues we fix
          </h2>
          <p className="muted">Tap your issue to request a visit.</p>
          <ul className="chips">
            {issuesFor(a).map((i) => (
              <li key={i.id}>
                <Link className="chip" href={visitHref(a.id, i.id)}>
                  <Icon name={i.icon} className="icon icon--sm" />
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {a.about && (
        <section className="section" aria-labelledby="about-h">
          <div className="wrap local-intro">
            <h2 id="about-h" className="h2">
              {a.about.heading}
            </h2>
            {a.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              <Link href="/service-coverage/">Check your area</Link>
            </p>
          </div>
        </section>
      )}

      <HowItWorks />

      <Faq />

      <section className="section" aria-labelledby="book-h">
        <div className="wrap">
          <div className="panel panel--cta">
            <div>
              <h2 id="book-h" className="h2">
                Book a visit for your {a.phrase}
              </h2>
              <p>Tell us the issue and your locality or PIN code. We’ll confirm on WhatsApp whether we can visit, and when.</p>
            </div>
            <div className="btn-row">
              <Link className="btn" href={visitHref(a.id)}>
                Request a visit <Icon name="arrow" className="icon icon--sm" />
              </Link>
              <Link className="btn btn--ghost" href="/service-coverage/">
                <Icon name="pin" className="icon icon--sm" /> Check your area
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section band band--white" aria-labelledby="also-h">
        <div className="wrap">
          <h2 id="also-h" className="h2">
            We also repair
          </h2>
          <ApplianceTiles exclude={a.id} />
        </div>
      </section>
    </>
  );
}
