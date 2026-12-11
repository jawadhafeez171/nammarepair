import { CoverageForm } from '@/components/CoverageForm';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { waUrl } from '@/lib/appliances';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta({
  path: '/service-coverage/',
  title: 'Check service coverage in Bengaluru',
  description: 'Share your Bengaluru locality or PIN code and check on WhatsApp whether NammaRepair can visit you.',
});

export default function CoveragePage() {
  return (
    <>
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
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap wrap--form">
          <CoverageForm />
          <noscript>
            <p className="panel">
              This form needs JavaScript. You can{' '}
              <a href={waUrl('Hi NammaRepair, do you cover my area?')}>message us on WhatsApp</a>.
            </p>
          </noscript>
        </div>
      </section>
    </>
  );
}
