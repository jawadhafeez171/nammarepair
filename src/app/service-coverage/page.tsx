import Link from 'next/link';
import { CoverageForm } from '@/components/CoverageForm';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { waUrl } from '@/lib/appliances';
import { AREAS } from '@/lib/areas';
import { localityByName } from '@/lib/localities';
import { pageMeta } from '@/lib/meta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata = pageMeta({
  path: '/service-coverage/',
  title: 'Check service coverage in Bengaluru',
  description:
    'Doorstep appliance repair across Bengaluru: Koramangala, Whitefield, Jayanagar, Hebbal, Malleshwaram and more. Share your locality or PIN code to check on WhatsApp.',
});

export default function CoveragePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Service coverage', href: '/service-coverage/' }]} />
      <section className="page-hero">
        <div className="page-hero__media">
          <Photo name="bengaluru-coverage" alt="Illustration: Bengaluru streetscape" sizes="(min-width: 860px) 50vw, 100vw" eager />
        </div>
        <div className="wrap page-hero__copy">
          <h1 className="h1">Check service coverage</h1>
          <p className="lede">Share your area to check availability.</p>
          <p className="city-pill">
            <Icon name="pin" /> Bengaluru
          </p>
          <div className="form-card">
            <CoverageForm />
            <noscript>
              <p className="panel">
                This form needs JavaScript. You can{' '}
                <a href={waUrl('Hi NammaRepair, do you cover my area?')}>message us on WhatsApp</a>.
              </p>
            </noscript>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="areas-h">
        <div className="wrap">
          <h2 id="areas-h" className="h2">
            Areas we serve in Bengaluru
          </h2>
          <p className="muted areas__intro">
            Don’t see your area? Share your locality or PIN code above and we’ll confirm on WhatsApp.
          </p>
          <div className="areas">
            {AREAS.map(({ zone, places }) => (
              <div key={zone} className="areas__zone">
                <h3 className="areas__head">{zone}</h3>
                <ul className="areas__list">
                  {places.map((place) => {
                    const page = localityByName[place];
                    return (
                      <li key={place} className={page ? 'has-page' : undefined}>
                        {page ? <Link href={`/${page.slug}/`}>{place}</Link> : place}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
