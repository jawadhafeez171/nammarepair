'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

// Five steps of a NammaRepair visit. Every claim here is one the site already makes (₹299 inspection,
// estimate before work, most repairs on the spot, 365-day warranty on parts).
const STEPS: [title: string, text: string, alt: string][] = [
  [
    'Book a visit',
    'Call, WhatsApp or request a visit online. We call back to confirm a time that suits you.',
    'Illustration: a woman on the phone at home, a washing machine behind her',
  ],
  [
    'We come and check',
    'A technician visits your home and diagnoses the fault. The ₹299 inspection covers the visit and the diagnosis.',
    'Illustration: a technician with a torch inspecting a front-load washing machine',
  ],
  [
    'Estimate first',
    'You get the repair cost before any work starts. Go ahead only if you’re happy with it.',
    'Illustration: a technician going over a written estimate with a customer beside a refrigerator',
  ],
  [
    'Repair at home',
    'Most faults are fixed on the spot, so there’s nothing to carry anywhere.',
    'Illustration: a technician repairing a wall-mounted AC with a screwdriver',
  ],
  [
    'Back to normal',
    'Your appliance is working again, with a 365-day warranty on the parts we fit.',
    'Illustration: a smiling family at their working refrigerator, the technician giving a thumbs-up',
  ],
];

const AUTO_MS = 4000;

export function HowWeWork() {
  const track = useRef<HTMLOListElement>(null);
  const section = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true); // the visitor's play/pause choice
  const [held, setHeld] = useState(false); // paused while hovered, focused or touched

  // Scroll by one card; the browser snaps to the nearest step. Past the last card, go back to the first.
  const go = (dir: 1 | -1, wrap = false) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduce ? 'auto' : 'smooth';
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (wrap && dir === 1 && atEnd) return el.scrollTo({ left: 0, behavior });
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior });
  };

  // Auto-rotate every few seconds, except for reduced-motion users, while held, or when off screen / in a background tab.
  useEffect(() => {
    if (!playing || held) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (section.current) io.observe(section.current);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) go(1, true);
    }, AUTO_MS);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [playing, held]);

  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: (e: React.FocusEvent) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false),
    onTouchStart: () => setHeld(true),
    onTouchEnd: () => window.setTimeout(() => setHeld(false), 3000),
  };

  return (
    <section className="section how-work" aria-labelledby="how-work-h" aria-roledescription="carousel" ref={section}>
      <div className="wrap">
        <div className="how-work__head">
          <div>
            <p className="how-work__eyebrow">Simple 5-step process</p>
            <h2 id="how-work-h" className="h2">
              How we work
            </h2>
            <p className="muted">From your call to a working appliance, without leaving home.</p>
          </div>
          <div className="how-work__nav">
            <button
              type="button"
              className="how-work__btn how-work__btn--play"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}
            >
              <svg viewBox="0 0 24 24" className="icon icon--sm" aria-hidden="true">
                {playing ? <path d="M8 5v14M16 5v14" /> : <path d="M7 5l12 7-12 7z" fill="currentColor" />}
              </svg>
            </button>
            <button type="button" className="how-work__btn" onClick={() => go(-1)} aria-label="Previous step">
              <Icon name="arrow" className="icon icon--sm how-work__prev" />
            </button>
            <button type="button" className="how-work__btn" onClick={() => go(1)} aria-label="Next step">
              <Icon name="arrow" className="icon icon--sm" />
            </button>
          </div>
        </div>
        <ol className="how-work__track" ref={track} {...hold}>
          {STEPS.map(([title, text, alt], i) => (
            <li key={title} className="how-work__card">
              <Image
                src={`/how_we_work/step-${i + 1}.webp`}
                alt={alt}
                width={800}
                height={360}
                sizes="(min-width: 1120px) 360px, (min-width: 700px) 46vw, 84vw"
                className="how-work__img"
              />
              <div className="how-work__body">
                <span className="how-work__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3">
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {title}
                </h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
