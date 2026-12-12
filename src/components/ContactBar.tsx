'use client';

import { useEffect } from 'react';
import { site } from '@/config/site';
import { CallbackLink, WhatsAppLink } from './ContactLinks';
import { Icon } from './Icon';

const FIELD = 'input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=hidden]), select, textarea';

export function ContactBar() {
  // On touch screens the keyboard pushes this fixed bar over the form, so step aside while typing.
  useEffect(() => {
    if (!matchMedia('(pointer: coarse)').matches) return;
    const root = document.documentElement;
    const isField = (el: EventTarget | null) => el instanceof Element && el.matches(FIELD);
    const onIn = (e: FocusEvent) => isField(e.target) && root.classList.add('typing');
    const onOut = (e: FocusEvent) => !isField(e.relatedTarget) && root.classList.remove('typing');
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => {
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
      root.classList.remove('typing');
    };
  }, []);

  // The footer repeats these actions, so the floating buttons step aside while it's on screen.
  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle('footer-in-view', e.isIntersecting), {
      rootMargin: '0px 0px -120px 0px',
    });
    io.observe(footer);
    return () => {
      io.disconnect();
      root.classList.remove('footer-in-view');
    };
  }, []);

  return (
    <nav className="contact-bar" aria-label="Contact us">
      <div className="contact-bar__inner">
        <CallbackLink className="contact-bar__side">
          <Icon name="callback" />
          <span>
            <span className="visually-hidden">Request a </span>Callback
          </span>
        </CallbackLink>
        <a className="contact-bar__call" href={`tel:${site.phone.tel}`} aria-label="Call NammaRepair">
          <Icon name="phone" className="icon icon--filled" />
          <span aria-hidden="true">Call</span>
        </a>
        <WhatsAppLink className="contact-bar__side contact-bar__side--wa">
          <Icon name="whatsapp" />
          <span>WhatsApp</span>
        </WhatsAppLink>
      </div>
    </nav>
  );
}
