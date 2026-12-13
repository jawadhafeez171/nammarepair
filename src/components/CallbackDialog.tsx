'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';
import { appliances } from '@/lib/appliances';
import { normaliseMobile } from '@/lib/mobile';
import { useContact } from './ContactProvider';
import { Icon } from './Icon';

type Status = 'idle' | 'sending' | 'done';

const UNAVAILABLE = 'Callback requests aren’t available right now. Please call us or message us on WhatsApp.';
const FAILED = 'We couldn’t send your request. Please try again, or call us or message us on WhatsApp.';

export function CallbackDialog() {
  const { callbackOpen, callbackAuto, closeCallback, callbackOpener, appliance } = useContact();
  const dialog = useRef<HTMLDialogElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [mobileError, setMobileError] = useState(false);
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [applianceValue, setApplianceValue] = useState('');

  // Open and close the native <dialog>, which handles focus trapping and Escape.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (callbackOpen && !el.open) {
      setStatus('idle');
      setError('');
      setMobileError(false);
      setApplianceValue(appliance ?? '');
      el.showModal();
      // A timed prompt shouldn't pop the phone keyboard: focus the dialog, not the field.
      if (callbackAuto) el.focus();
      else mobileRef.current?.focus();
    } else if (!callbackOpen && el.open) {
      el.close();
    }
  }, [callbackOpen, callbackAuto, appliance]);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  const onClose = () => {
    closeCallback();
    callbackOpener.current?.focus();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    const number = normaliseMobile(String(form.get('mobile') ?? ''));
    if (!number) {
      setMobileError(true);
      mobileRef.current?.focus();
      return;
    }
    setMobileError(false);
    setStatus('sending');
    let failure = '';
    try {
      const res = await fetch('/api/callback/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          mobile: `+91${number}`,
          appliance: form.get('appliance') || null,
          locality: String(form.get('locality') ?? '').trim() || null,
          page: window.location.pathname,
          website: form.get('website') || '', // honeypot: real people leave this empty
        }),
      });
      if (res.status === 503) failure = UNAVAILABLE;
      else if (!res.ok) failure = FAILED;
    } catch {
      failure = FAILED;
    }
    if (failure) {
      setStatus('idle');
      setError(failure);
      return;
    }
    // Confirm only after the server accepted the request.
    (e.target as HTMLFormElement).reset();
    setSentTo(`+91 ${number.slice(0, 5)} ${number.slice(5)}`);
    setStatus('done');
  }

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      className="dialog"
      aria-labelledby="callback-title"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && closeCallback()}
    >
      <div className="dialog__body">
        <button className="dialog__close" type="button" onClick={closeCallback}>
          <Icon name="close" />
          <span className="visually-hidden">Close</span>
        </button>

        {status !== 'done' ? (
          <div>
            <h2 id="callback-title" className="h2">
              Request a callback
            </h2>
            <p className="muted">Share your number and we’ll call you back to discuss the repair.</p>
            <p className="dialog__perks">₹150 off your first repair · 365-day warranty on parts</p>
            <form className="form" noValidate onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="cb-mobile">
                  Mobile number{' '}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  ref={mobileRef}
                  id="cb-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="10-digit mobile number"
                  aria-describedby="cb-mobile-err"
                  aria-invalid={mobileError || undefined}
                  onChange={(e) => mobileError && setMobileError(!normaliseMobile(e.target.value))}
                />
                <p className="field__error" id="cb-mobile-err" hidden={!mobileError}>
                  Enter a 10-digit Indian mobile number.
                </p>
              </div>
              <div className="field">
                <label htmlFor="cb-appliance">
                  Appliance <span className="opt">(optional)</span>
                </label>
                <select
                  id="cb-appliance"
                  name="appliance"
                  value={applianceValue}
                  onChange={(e) => setApplianceValue(e.target.value)}
                >
                  <option value="">Choose an appliance</option>
                  {appliances.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="cb-locality">
                  Locality <span className="opt">(optional)</span>
                </label>
                <input
                  id="cb-locality"
                  name="locality"
                  type="text"
                  autoComplete="address-level3"
                  maxLength={100}
                  placeholder="e.g. HSR Layout, Koramangala"
                />
              </div>
              {/* Honeypot for bots: hidden from people and assistive tech. */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="cb-website">Website</label>
                <input id="cb-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <p className="form__status" role="alert" hidden={!error}>
                {error}
              </p>
              <button className="btn btn--block" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Request callback'}
              </button>
              <p className="form__fine">
                By submitting, you agree to be contacted about your repair. See our{' '}
                <a href="/privacy-policy/">privacy policy</a>.
              </p>
            </form>
          </div>
        ) : (
          <div className="dialog__done" ref={doneRef} tabIndex={-1}>
            <span className="done-mark">
              <Icon name="check" />
            </span>
            <h2 id="callback-title" className="h2">
              Request received
            </h2>
            <p>
              We’ll call you on <strong>{sentTo}</strong>.
            </p>
            <p className="muted">
              Need help sooner? Call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
            </p>
            <button className="btn btn--block" type="button" onClick={closeCallback}>
              Done
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
