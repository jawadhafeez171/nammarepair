import { Suspense } from 'react';
import { Offer, SlotsNote } from '@/components/Offer';
import { Photo } from '@/components/Photo';
import { VisitForm } from '@/components/VisitForm';
import { site } from '@/config/site';
import { waText, waUrl } from '@/lib/appliances';
import { pageMeta } from '@/lib/meta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

// Refresh every 10 minutes so the Christmas offer card switches off on time (see components/Offer.tsx).
export const revalidate = 600;

export const metadata = pageMeta({
  path: '/request-a-visit/',
  title: 'Request a doorstep repair visit in Bengaluru',
  description:
    'Tell us your appliance, the issue and your locality or PIN code, then confirm your doorstep visit with NammaRepair on WhatsApp.',
});

export default function RequestVisitPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Request a visit', href: '/request-a-visit/' }]} />
      <section className="page-hero">
        <div className="page-hero__media">
          <Photo
            name="technician-inspection"
            alt="Illustration: technician inspecting a front-load washing machine"
            sizes="(min-width: 860px) 50vw, 100vw"
            eager
          />
        </div>
        <div className="wrap page-hero__copy">
          <h1 className="h1">Request a visit</h1>
          <p className="lede">Tell us about your appliance and issue. We’ll take it from there.</p>
          <Offer variant="offer--inline" />
          <SlotsNote />
          <div className="form-card">
            {/* The form reads ?appliance=…&issue=… on the client, so the page itself stays static. */}
            <Suspense>
              <VisitForm />
            </Suspense>
            <noscript>
              <p className="panel">
                This form needs JavaScript. You can <a href={waUrl(waText())}>message us on WhatsApp</a> or{' '}
                <a href={`tel:${site.phone.tel}`}>call {site.phone.display}</a>.
              </p>
            </noscript>
          </div>
        </div>
      </section>
    </>
  );
}
