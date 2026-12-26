import { Icon, type IconName } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { site } from '@/config/site';
import { waUrl } from '@/lib/appliances';
import { pageMeta } from '@/lib/meta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata = pageMeta({
  path: '/privacy-policy/',
  title: 'Privacy policy',
  description:
    'How NammaRepair.com handles the details you share when you request a callback, message us on WhatsApp or call.',
});

function Item({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="policy-item">
      <span className="policy-item__icon">
        <Icon name={icon} />
      </span>
      <div>
        <h2 className="h3">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Privacy policy', href: '/privacy-policy/' }]} />
      <section className="wrap">
        <div className="privacy-hero">
          <h1 className="h1">Privacy policy</h1>
          <Photo name="ac-alternate" alt="" sizes="(min-width: 860px) 40vw, 50vw" eager />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap prose">
          <p>
            This policy explains how NammaRepair.com handles the information you share with us when you request a
            callback, message us on WhatsApp or call us. Last updated {site.privacyUpdated}.
          </p>

          <Item icon="callback" title="Callback and visit requests">
            <p>
              When you request a callback or a visit we collect your mobile number and, if you choose to share them, your
              appliance and locality. Our website sends these details to our team as a Telegram message, so they are also processed
              by Telegram. We use them only to call you back and arrange your repair.
            </p>
          </Item>

          <Item icon="whatsapp" title="WhatsApp">
            <p>
              The Request a Visit and Service Coverage pages don’t send anything to us directly. They open WhatsApp with a
              message you can review and edit before sending. When you message us, we see your WhatsApp number, name and
              what you send, and use them to understand your repair need, confirm coverage and schedule a visit. WhatsApp
              handles your messages under its own terms and privacy policy.
            </p>
          </Item>

          <Item icon="phone" title="Phone calls and visits">
            <p>
              When you call us or book a visit, we use your number, address and appliance details to arrange and carry out
              the repair and to follow up on it.
            </p>
          </Item>

          <Item icon="shield" title="Analytics, advertising and cookies">
            <p>
              We use Google Tag Manager to run measurement tools, such as Google Analytics, that show us how visitors
              use the site so we can improve it. These tools may set cookies and send Google information such as the
              pages you visit, your device and browser type, and your approximate location. You can block or delete
              cookies in your browser settings. Fonts and images are served from our own site. Our hosting provider
              processes standard technical information, such as your IP address and browser type, to deliver the site
              and keep it secure.
            </p>
          </Item>

          <Item icon="check" title="Sharing and keeping your details">
            <p>
              We do not sell your details or share them for marketing. We keep them only as long as we need them to
              provide and follow up on your repair. You can ask us to delete them at any time.
            </p>
          </Item>

          <Item icon="dots" title="Privacy questions">
            <p>
              To ask about your information or to have it deleted, call{' '}
              <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, message us on{' '}
              <a href={waUrl('Hi NammaRepair, I have a privacy question.')}>WhatsApp</a> or email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </Item>
        </div>
      </section>
    </>
  );
}
