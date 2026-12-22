import Link from 'next/link';
import { site } from '@/config/site';
import { WhatsAppLink } from './ContactLinks';
import { Icon } from './Icon';

// Every answer restates something already promised elsewhere on the site.
// Don't add timings, prices, brands or areas here until they're confirmed.
// The offer terms below were confirmed by the owner on 13 December 2026; keep them in step with Perks.tsx.
type Item = { q: string; a: React.ReactNode; text: string };

const ITEMS: Item[] = [
  {
    q: 'What does the ₹199 inspection cover?',
    text: 'The ₹199 covers the doorstep visit and the diagnosis of your appliance.',
    a: <>The ₹199 covers the doorstep visit and the diagnosis of your appliance.</>,
  },
  {
    q: 'Will I know the repair cost before any work starts?',
    text: 'Yes. We share the repair estimate first, and no work starts until you decide.',
    a: <>Yes. We share the repair estimate first, and no work starts until you decide.</>,
  },
  {
    q: 'Do I pay the ₹199 on top of the repair?',
    text: 'No. If you go ahead with the repair, the ₹199 is deducted from your repair bill.',
    a: <>No. If you go ahead with the repair, the ₹199 is deducted from your repair bill.</>,
  },
  {
    q: 'What if I decide not to repair?',
    text: 'You pay only the ₹199 inspection.',
    a: <>You pay only the ₹199 inspection.</>,
  },
  {
    q: 'How does the ₹150 discount work?',
    text: 'On your first booking with us, we take ₹150 off the repair bill. It applies to the repair, not the ₹199 inspection, and it is in addition to the ₹199 credit.',
    a: (
      <>
        On your first booking with us, we take ₹150 off the repair bill. It applies to the repair, not the ₹199
        inspection, and it’s in addition to the ₹199 credit.
      </>
    ),
  },
  {
    q: 'What is the free general service?',
    text: 'After your first booking, your next general service is free for any appliance we service: washing machine, refrigerator or AC. Book it within 6 months. Any parts or gas top-up needed are charged.',
    a: (
      <>
        After your first booking, your next general service is free for any appliance we service: washing machine,
        refrigerator or AC. Book it within 6 months. Any parts or gas top-up needed are charged.
      </>
    ),
  },
  {
    q: 'What does the 365-day warranty cover?',
    text: 'Parts we replace carry a 365-day NammaRepair warranty. If a part we fitted fails within 365 days, we replace it free, including the labour to fit it. Keep your repair bill to claim. This warranty is from NammaRepair, not from the appliance brand.',
    a: (
      <>
        Parts we replace carry a 365-day NammaRepair warranty. If a part we fitted fails within 365 days, we replace it
        free, including the labour to fit it. Keep your repair bill to claim. This warranty is from NammaRepair, not
        from the appliance brand.
      </>
    ),
  },
  {
    q: 'Which appliances do you repair?',
    text: 'Washing machines, refrigerators and ACs, including split and window ACs.',
    a: (
      <>
        <Link href="/washing-machine-repair/">Washing machines</Link>, <Link href="/refrigerator-repair/">refrigerators</Link>{' '}
        and <Link href="/ac-repair/">ACs</Link>, including split and window ACs.
      </>
    ),
  },
  {
    q: 'Do you come to my area?',
    text: 'Yes, we work all over Bengaluru. Share your locality or PIN code on the service coverage page and we will confirm your visit on WhatsApp.',
    a: (
      <>
        Yes, we work all over Bengaluru. Share your locality or PIN code on the{' '}
        <Link href="/service-coverage/">service coverage page</Link> and we’ll confirm your visit on WhatsApp.
      </>
    ),
  },
  {
    q: 'Are you an authorised service centre?',
    text: 'No. NammaRepair.com is an independent repair service, not an authorised service centre for any appliance brand. If your appliance is still under the manufacturer’s warranty, check with the brand first, as a third-party repair may affect the warranty.',
    a: (
      <>
        No. NammaRepair.com is an independent repair service, not an authorised service centre for any appliance brand.
        If your appliance is still under the manufacturer’s warranty, check with the brand first, as a third-party repair
        may affect the warranty.
      </>
    ),
  },
  {
    q: 'How do I book a visit?',
    text: 'Fill in the request a visit form with your appliance, the issue and your locality, then continue on WhatsApp. You can also call us or request a callback.',
    a: (
      <>
        Fill in the <Link href="/request-a-visit/">request a visit form</Link> with your appliance, the issue and your
        locality, then continue on WhatsApp. You can also call us or request a callback.
      </>
    ),
  },
];

/** `extra`: page-specific questions (e.g. locality pages), shown first. */
export function Faq({ extra = [] }: { extra?: { q: string; text: string }[] }) {
  const items: Item[] = [...extra.map(({ q, text }) => ({ q, text, a: <>{text}</> })), ...ITEMS];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, text }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };
  return (
    <section className="section" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div className="faq__intro">
          <h2 id="faq-h" className="h2">
            Questions people ask
          </h2>
          <p className="muted">About the ₹199 inspection, the estimate and booking a visit.</p>
          {/* Desktop only: on phones the contact bar does this job. */}
          <div className="faq__help">
            <p className="faq__help-title">Still have a question?</p>
            <p>Ask us directly. We’re happy to help before you book.</p>
            <div className="btn-row">
              <a className="btn btn--small" href={`tel:${site.phone.tel}`}>
                <Icon name="phone" className="icon icon--sm icon--filled" /> Call
              </a>
              <WhatsAppLink className="btn btn--small btn--ghost">
                <Icon name="whatsapp" className="icon icon--sm" /> WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
        <div className="faq__list">
          {items.map(({ q, a }) => (
            <details key={q} className="faq__item">
              <summary>
                {q}
                <Icon name="chevron" className="icon icon--sm faq__chev" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
