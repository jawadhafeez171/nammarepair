'use client';

import { useRef, useState } from 'react';
import { openWhatsApp } from '@/lib/appliances';
import { Icon } from './Icon';

export function CoverageForm() {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const locality = input.current?.value.trim() ?? '';
    setError(!locality);
    if (!locality) return input.current?.focus();
    openWhatsApp(`Hi NammaRepair, do you provide service in my area?\nLocality / PIN: ${locality}`, 'coverage_form');
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="c-locality">Locality or PIN code</label>
        <input
          ref={input}
          id="c-locality"
          name="locality"
          type="text"
          required
          autoComplete="postal-code"
          maxLength={100}
          placeholder="Enter your locality or PIN code"
          aria-describedby="c-locality-err"
          aria-invalid={error || undefined}
          onChange={() => error && setError(false)}
        />
        <p className="field__error" id="c-locality-err" hidden={!error}>
          Enter your locality or PIN code.
        </p>
      </div>
      <button className="btn btn--block" type="submit">
        <Icon name="whatsapp" /> Check on WhatsApp
      </button>
      <p className="form__fine center">We’ll reply in chat to confirm whether we can visit.</p>
    </form>
  );
}
