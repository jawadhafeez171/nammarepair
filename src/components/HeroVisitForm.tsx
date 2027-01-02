'use client';

import { useEffect, useRef, useState } from 'react';
import { appliances, byId } from '@/lib/appliances';
import { normaliseMobile } from '@/lib/mobile';
import { WhatsAppLink } from './ContactLinks';
import { Icon, type IconName } from './Icon';

type Status = 'idle' | 'sending' | 'done';
type Errors = { mobile?: boolean; appliance?: boolean };
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void };

const UNAVAILABLE = 'Visit requests aren’t available right now. Please call us or message us on WhatsApp.';
const APP_ICON: Record<string, IconName> = { 'washing-machine': 'washer', refrigerator: 'fridge', ac: 'ac' };
const APP_SHORT: Record<string, string> = { 'washing-machine': 'Washer', refrigerator: 'Fridge', ac: 'AC' };

const FAILED = 'We couldn’t send your request. Please try again, or call us or message us on WhatsApp.';

type Props = {
  /** Appliance pages: the appliance is known, so the choice is skipped and this id is sent. */
  appliance?: string;
  /** Area pages: sent with the request so the team sees where it came from. */
  locality?: string;
  /** Where the form sits, for the analytics event. */
  location?: string;
};

/** Visit form: mobile number (+ appliance), sent to the team's Telegram through /api/callback.
 *  Used in the home hero and at the top of the appliance and area pages. On phones the appliance is optional. */
export function HeroVisitForm({ appliance: fixedAppliance, locality, location = 'home_hero' }: Props = {}) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState('');
  const [sent, setSent] = useState({ to: '', appliance: '' });
  const mobileRef = useRef<HTMLInputElement>(null);
  const applianceRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFailure('');
    const form = new FormData(e.currentTarget);
    const number = normaliseMobile(String(form.get('mobile') ?? ''));
    const appliance = fixedAppliance ?? String(form.get('appliance') ?? '');
    // Wide screens require an appliance; on phones the chips are an optional extra, so the number alone books.
    const askAppliance =
      !!applianceRef.current &&
      applianceRef.current.getClientRects().length > 0 &&
      window.matchMedia('(min-width: 600px)').matches;
    const next: Errors = { mobile: !number, appliance: askAppliance && !byId[appliance] };
    setErrors(next);
    if (next.mobile) return mobileRef.current?.focus();
    if (next.appliance) return applianceRef.current?.focus();

    setStatus('sending');
    let problem = '';
    try {
      const res = await fetch('/api/callback/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          kind: 'visit',
          mobile: `+91${number}`,
          appliance,
          ...(locality ? { locality } : {}),
          page: window.location.pathname,
          website: form.get('website') || '', // honeypot: real people leave this empty
        }),
      });
      if (res.status === 503) problem = UNAVAILABLE;
      else if (!res.ok) problem = FAILED;
    } catch {
      problem = FAILED;
    }
    if (problem) {
      setStatus('idle');
      setFailure(problem);
      return;
    }
    // Lead event for GTM / Analytics (no personal details).
    const w = window as DataLayerWindow;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: 'visit_request', appliance: appliance || 'not_given', form_location: location });
    w.gtag?.('event', 'visit_request', { appliance: appliance || 'not_given', form_location: location });

    setSent({ to: `+91 ${number!.slice(0, 5)} ${number!.slice(5)}`, appliance: appliance === 'ac' ? 'AC' : (byId[appliance]?.name.toLowerCase() ?? '') });
    setStatus('done');
  }

  if (status === 'done') {
    return (
      <div className="hero-form hero-form--done" ref={doneRef} tabIndex={-1} role="status">
        <span className="done-mark">
          <Icon name="check" />
        </span>
        <p className="hero-form__title">Request received</p>
        <p>
          We’ll call you on <strong>{sent.to}</strong> to confirm your {sent.appliance ? `${sent.appliance} ` : ''}visit.
        </p>
        <p className="hero-form__fine">
          Prefer chat? <WhatsAppLink>Message us on WhatsApp</WhatsAppLink>
        </p>
      </div>
    );
  }

  return (
    <form className="hero-form hero-form--v2" noValidate onSubmit={onSubmit} aria-labelledby="hero-form-title">
      <p className="hv__title">
        <span id="hero-form-title">Request a visit</span>
        <span className="hv__note">
          <Icon name="check" className="icon" /> We call to confirm
        </span>
      </p>
      {/* What booking costs, next to the decision (same wording as the site description). */}
      <p className="hv__price">
        <strong>₹299 inspection</strong>, credited if you go ahead · Estimate before any work
      </p>
      {!fixedAppliance && (
        <fieldset
          className="hv__apps"
          aria-describedby="hv-appliance-err"
          aria-invalid={errors.appliance || undefined}
        >
          <legend className="visually-hidden">What needs fixing?</legend>
          {/* Phones only: a short visible lead-in before the chips. */}
          <span className="hv__lead" aria-hidden="true">
            We fix:
          </span>
          <div className="hv__tiles">
            {appliances.map((a, i) => (
              <label key={a.id} className="hv__tile">
                <input
                  ref={i === 0 ? applianceRef : undefined}
                  type="radio"
                  name="appliance"
                  value={a.id}
                  onChange={() => errors.appliance && setErrors((x) => ({ ...x, appliance: false }))}
                />
                <span className="hv__tile-box">
                  <Icon name={APP_ICON[a.id] ?? 'dots'} className="icon" />
                  <span>{APP_SHORT[a.id] ?? a.name}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="field__error" id="hv-appliance-err" hidden={!errors.appliance}>
            Choose your appliance.
          </p>
        </fieldset>
      )}
      <div className="hv__mobile">
        <label className="visually-hidden" htmlFor="hv-mobile">
          Your mobile number
        </label>
        <div className="hv__row">
          <div className="hv__phone" aria-invalid={errors.mobile || undefined}>
            <span className="hv__cc" aria-hidden="true">
              +91
            </span>
            <input
              ref={mobileRef}
              id="hv-mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              placeholder="Mobile number"
              aria-describedby="hv-mobile-err"
              aria-invalid={errors.mobile || undefined}
              onChange={(e) => errors.mobile && setErrors((x) => ({ ...x, mobile: !normaliseMobile(e.target.value) }))}
            />
          </div>
          <button className="hv__submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Book visit'} <Icon name="arrow" className="icon icon--sm" />
          </button>
        </div>
        <p className="field__error" id="hv-mobile-err" hidden={!errors.mobile}>
          Enter a 10-digit Indian mobile number.
        </p>
        {/* Phones only (the title row and price line are hidden there): what happens next and what it costs. */}
        <p className="hv__mini">
          <Icon name="check" className="icon" />
          <span>
            We call to confirm · <strong>₹299 inspection</strong>, credited if you go ahead
          </span>
        </p>
      </div>
      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="hv-website">Website</label>
        <input id="hv-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form__status" role="alert" hidden={!failure}>
        {failure}
      </p>
    </form>
  );
}
