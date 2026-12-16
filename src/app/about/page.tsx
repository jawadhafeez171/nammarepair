import { ApplianceTiles } from '@/components/ApplianceTiles';
import { CallbackLink, WhatsAppLink } from '@/components/ContactLinks';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { site } from '@/config/site';
import { pageMeta } from '@/lib/meta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata = pageMeta({
  path: '/about/',
  title: 'About & contact',
  description:
    'NammaRepair.com is an independent doorstep repair service for washing machines, refrigerators and ACs in Bengaluru. Call, WhatsApp or request a callback.',
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'About & contact', href: '/about/' }]} />
      <section className="about-hero">
        <div className="about-hero__media">
          <Photo
            name="about-technician"
            alt="Illustration: technician with a tool bag next to a washing machine"
            sizes="(min-width: 860px) 55vw, 100vw"
            eager
          />
        </div>
        <div className="about-hero__panel">
          <h1 className="h1">Independent appliance repair in Bengaluru</h1>
          <p className="lede">Doorstep repair for your washing machine, refrigerator and AC.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <ApplianceTiles />
        </div>
      </section>

      <section className="section" aria-labelledby="about-h">
        <div className="wrap prose">
          <h2 id="about-h" className="h2">
            About NammaRepair.com
          </h2>
          <p>
            NammaRepair.com is an independent appliance repair service in Bengaluru. We come to your home to diagnose and
            repair washing machines, refrigerators and ACs.
          </p>
          <p>
            We are not an authorised service centre for any appliance brand. If your appliance is still under the
            manufacturer’s warranty, check with the brand first, as a third-party repair may affect the warranty.
          </p>
          <p>
            Every visit starts with a ₹199 doorstep inspection. We share the repair estimate before starting any work. If
            you go ahead, the ₹199 is deducted from your repair bill. If you don’t, you pay only the ₹199.
          </p>
        </div>
      </section>

      <section className="section" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="panel panel--mint">
            <h2 id="contact-h" className="h2">
              Get in touch
            </h2>
            <p>Have a repair need or a question? Choose the way that suits you.</p>
            <ul className="contact-list">
              <li>
                <a href={`tel:${site.phone.tel}`}>
                  <Icon name="phone" />
                  <span>
                    <strong>Call</strong>
                    {site.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <WhatsAppLink>
                  <Icon name="whatsapp" />
                  <span>
                    <strong>WhatsApp</strong>
                    {site.phone.display}
                  </span>
                </WhatsAppLink>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Icon name="mail" />
                  <span>
                    <strong>Email</strong>
                    {site.email}
                  </span>
                </a>
              </li>
              <li>
                <CallbackLink>
                  <Icon name="callback" />
                  <span>
                    <strong>Request a callback</strong>We’ll call you back
                  </span>
                </CallbackLink>
              </li>
            </ul>
            {site.hours && <p className="muted">Hours: {site.hours}</p>}
          </div>
        </div>
      </section>
    </>
  );
}
