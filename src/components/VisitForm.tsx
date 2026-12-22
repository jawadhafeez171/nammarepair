'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { appliances, byId, issuesFor, openWhatsApp } from '@/lib/appliances';
import { useContact } from './ContactProvider';
import { Icon } from './Icon';

type Errors = { appliance?: boolean; issue?: boolean; locality?: boolean };

export function VisitForm() {
  const params = useSearchParams();
  const { setSelection } = useContact();
  const [appliance, setAppliance] = useState('');
  const [issue, setIssue] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const refs = {
    appliance: useRef<HTMLSelectElement>(null),
    issue: useRef<HTMLSelectElement>(null),
    locality: useRef<HTMLInputElement>(null),
  };

  // Prefill from links like /request-a-visit/?appliance=ac&issue=noise or ?locality=Thanisandra
  useEffect(() => {
    const loc = params.get('locality');
    if (loc && refs.locality.current && !refs.locality.current.value) refs.locality.current.value = loc.slice(0, 100);
    const a = byId[params.get('appliance') ?? ''];
    if (!a) return;
    const i = issuesFor(a).find((x) => x.id === params.get('issue'));
    setAppliance(a.id);
    setIssue(i?.id ?? '');
  }, [params]);

  // Keep the contact bar's WhatsApp message in step with the form.
  useEffect(() => setSelection({ appliance: appliance || undefined, issue: issue || undefined }), [appliance, issue, setSelection]);

  const current = byId[appliance];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const locality = refs.locality.current?.value.trim() ?? '';
    const next: Errors = { appliance: !current, issue: !!current && !issue, locality: !locality };
    setErrors(next);
    const firstBad = (['appliance', 'issue', 'locality'] as const).find((k) => next[k]);
    if (firstBad) return refs[firstBad].current?.focus();

    const issueLabel = issuesFor(current).find((i) => i.id === issue)?.label;
    openWhatsApp(
      `Hi NammaRepair, I’d like to book a doorstep visit.\nAppliance: ${current.name}\nIssue: ${issueLabel}\nLocality / PIN: ${locality}`,
      'visit_form'
    );
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <p className="form__lead">
        <Icon name="clock" className="icon icon--sm" /> Three quick details, about 30 seconds.
      </p>
      <div className="field">
        <label htmlFor="v-appliance">
          <span className="field__num" aria-hidden="true">1</span>Appliance
        </label>
        <select
          ref={refs.appliance}
          id="v-appliance"
          name="appliance"
          required
          aria-describedby="v-appliance-err"
          aria-invalid={errors.appliance || undefined}
          value={appliance}
          onChange={(e) => {
            setAppliance(e.target.value);
            setIssue('');
            setErrors((x) => ({ ...x, appliance: false }));
          }}
        >
          <option value="">Choose an appliance</option>
          {appliances.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <p className="field__error" id="v-appliance-err" hidden={!errors.appliance}>
          Choose your appliance.
        </p>
      </div>
      <div className="field">
        <label htmlFor="v-issue">
          <span className="field__num" aria-hidden="true">2</span>Issue
        </label>
        <select
          ref={refs.issue}
          id="v-issue"
          name="issue"
          required
          disabled={!current}
          aria-describedby="v-issue-err"
          aria-invalid={errors.issue || undefined}
          value={issue}
          onChange={(e) => {
            setIssue(e.target.value);
            setErrors((x) => ({ ...x, issue: false }));
          }}
        >
          <option value="">{current ? 'Choose the issue' : 'Choose an appliance first'}</option>
          {current &&
            issuesFor(current).map((i) => (
              <option key={i.id} value={i.id}>
                {i.label}
              </option>
            ))}
        </select>
        <p className="field__error" id="v-issue-err" hidden={!errors.issue}>
          Choose the issue.
        </p>
      </div>
      <div className="field">
        <label htmlFor="v-locality">
          <span className="field__num" aria-hidden="true">3</span>Locality or PIN code
        </label>
        <input
          ref={refs.locality}
          id="v-locality"
          name="locality"
          type="text"
          required
          autoComplete="postal-code"
          maxLength={100}
          placeholder="e.g. Hebbal or 560024"
          aria-describedby="v-locality-err"
          aria-invalid={errors.locality || undefined}
          onChange={() => errors.locality && setErrors((x) => ({ ...x, locality: false }))}
        />
        <p className="field__error" id="v-locality-err" hidden={!errors.locality}>
          Enter your locality or PIN code.
        </p>
      </div>
      <button className="btn btn--block" type="submit">
        <Icon name="whatsapp" /> Continue on WhatsApp
      </button>
      <p className="form__fine center">We’ll confirm availability and your visit in chat.</p>
    </form>
  );
}
