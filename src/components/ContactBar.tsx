'use client';

import { useEffect } from 'react';
import { site } from '@/config/site';
import { WhatsAppLink } from './ContactLinks';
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

  // On phones the home page's booking card has its own Book button: step aside only while that button is fully on
  // screen, and come back once the request is sent (the button is gone then). CSS limits this to phones.
  useEffect(() => {
    const card = document.querySelector('.hero-offer');
    if (!card) return;
    const root = document.documentElement;
    let watched: Element | null = null;
    const io = new IntersectionObserver(([e]) => root.classList.toggle('card-in-view', e.isIntersecting), { threshold: 0.9 });
    const sync = () => {
      const btn = card.querySelector('.hv__submit');
      if (btn === watched) return;
      if (watched) io.unobserve(watched);
      watched = btn;
      if (btn) io.observe(btn);
      else root.classList.remove('card-in-view');
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(card, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('card-in-view');
    };
  }, []);

  // Floating stack, bottom right: round WhatsApp above a Call pill that shows the number.
  return (
    <nav className="contact-bar" aria-label="Contact us">
      <div className="contact-bar__inner">
        <WhatsAppLink className="contact-bar__wa" aria-label="Message NammaRepair on WhatsApp">
          <Icon name="whatsapp" />
        </WhatsAppLink>
        <a className="contact-bar__call" href={`tel:${site.phone.tel}`} aria-label={`Call NammaRepair on ${site.phone.display}`}>
          <Icon name="phone" className="icon icon--filled" />
          <span aria-hidden="true">{site.phone.display.replace(/^\+91\s*/, '')}</span>
        </a>
      </div>
    </nav>
  );
}
