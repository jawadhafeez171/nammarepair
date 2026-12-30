'use client';

// "How the ₹199 inspection works": one bill that fills in as the steps play.
// Steps 1–2 happen in order; then the visitor decides, so the last two are a fork, not a sequence.
// A single progress bar under the bill drives autoplay: when its CSS animation ends we move on,
// so pausing that one bar (button, off-screen, or after a tap) pauses everything.
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Scene } from './HowScenes';

type Step = { title: string; text: string; pill: string; summary: string; };

const STEPS: Step[] = [
  {
    title: 'We visit and diagnose.',
    text: '₹199 covers the doorstep visit and the diagnosis.',
    pill: 'Visit',
    summary: 'Bill so far: doorstep inspection ₹199. You pay ₹199.',
  },
  {
    title: 'You get the estimate first.',
    text: 'We share the repair estimate before any work starts.',
    pill: 'Estimate',
    summary: 'Bill: doorstep inspection ₹199, repair estimate as quoted. ₹199 so far, and you decide.',
  },
  {
    title: 'If you go ahead',
    text: 'The ₹199 is credited, and your first repair is ₹150 off.',
    pill: 'Go ahead',
    summary: 'If you go ahead: inspection ₹199, inspection credit minus ₹199, and on your first booking minus ₹150 more. You pay the repair only, less ₹150.',
  },
  {
    title: 'If you don’t',
    text: 'You pay only the ₹199 inspection.',
    pill: 'Don’t repair',
    summary: 'If you don’t go ahead: inspection ₹199, repair declined. You pay ₹199.',
  },
];

// What the bill shows at each step.
const STATUS = ['Visit & diagnosis', 'Estimate shared', 'Going ahead', 'Not repairing'];
const ESTIMATE = ['', 'As quoted', 'As quoted', 'Declined'];
const TOTAL = ['₹199', '₹199 so far', 'Repair − ₹150', '₹199'];

/** Crossfades from the previous value to the new one, so the figure is never blank. */
function Swap({ value }: { value: string }) {
  const [items, setItems] = useState([{ v: value, k: 0 }]);
  useEffect(() => {
    setItems((prev) => (prev[0].v === value ? prev : [{ v: value, k: prev[0].k + 1 }, prev[0]]));
  }, [value]);
  return (
    <span className="swap">
      {items.map((it, i) => (
        <span
          key={it.k}
          className={i === 0 ? 'swap__in' : 'swap__out'}
          onAnimationEnd={i === 0 ? undefined : () => setItems((p) => p.slice(0, 1))}
        >
          {it.v}
        </span>
      ))}
    </span>
  );
}

function Bill({ step }: { step: number }) {
  return (
    <div className={`ledger is-s${step}`}>
      <div className="ledger__head">
        <p className="ledger__title">What you pay</p>
        <p className="ledger__status">
          {step === 2 && <Icon name="check" className="icon icon--sm" />}
          <Swap value={STATUS[step]} />
        </p>
      </div>

      <div className="ledger__row">
        <span>
          Doorstep inspection<small>Visit + diagnosis</small>
        </span>
        <span>₹199</span>
      </div>

      <div className="ledger__slot ledger__slot--est">
        <div>
          <div className="ledger__row ledger__row--est">
            <span>
              <span className="ledger__strike">Repair estimate</span>
              <small>Shared before any work starts</small>
            </span>
            <span className="ledger__quote">
              <Swap value={ESTIMATE[step] || 'As quoted'} />
            </span>
          </div>
        </div>
      </div>

      <div className="ledger__slot ledger__slot--credit">
        <div>
          <div className="ledger__row ledger__row--credit">
            <span>Inspection credit</span>
            <span>−₹199</span>
          </div>
          <div className="ledger__row ledger__row--credit ledger__row--perk">
            <span>
              First-repair discount<small>On your first booking</small>
            </span>
            <span>−₹150</span>
          </div>
        </div>
      </div>

      <div className="ledger__total">
        <span>You pay</span>
        <span className="ledger__amount">
          <Swap value={TOTAL[step]} />
        </span>
      </div>
    </div>
  );
}

export function HowItWorks({ heading = 'How the ₹199 inspection works' }: { heading?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [bill, setBill] = useState(0); // what the bill shows; lags `current` on the fork
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const [userPaused, setUserPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [ready, setReady] = useState(false); // autoplay starts only once React can advance it
  const [announce, setAnnounce] = useState('');
  // The cartoon scenes are drawn only once the section comes near the screen: they are heavy inline drawings and sit
  // far down the page, so leaving them out of the first render speeds up the page's first paint.
  const [near, setNear] = useState(false);

  useEffect(() => {
    setReady(true);
    // Play only while the bill itself is mostly in view.
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0.5 });
    if (stage.current) io.observe(stage.current);
    const nearIo = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        nearIo.disconnect();
      },
      { rootMargin: '800px 0px' }
    );
    if (stage.current) nearIo.observe(stage.current);
    return () => {
      io.disconnect();
      nearIo.disconnect();
    };
  }, []);

  // The two outcomes both start from the estimate: going from "go ahead" to "don't",
  // the credit closes first, then the estimate is declined.
  useEffect(() => {
    if (current === 3 && bill === 2) {
      setBill(1);
      const t = setTimeout(() => setBill(3), 450);
      return () => clearTimeout(t);
    }
    setBill(current);
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (i: number) => {
    setCurrent((i + STEPS.length) % STEPS.length);
    setCycle((c) => c + 1);
  };
  // A tap or Enter holds that step so it can be read, and tells screen readers what the bill shows.
  const pick = (i: number) => {
    go(i);
    setUserPaused(true);
    setAnnounce(STEPS[i].summary);
  };
  const paused = userPaused || offscreen;

  const stepButton = (i: number) => (
    <li key={i} className={`${i === current ? 'is-active' : ''}${i >= 2 ? ' is-branch' : ''}`}>
      <button
        type="button"
        className="how__step"
        aria-current={i === current ? 'step' : undefined}
        onClick={() => pick(i)}
      >
        <strong>{STEPS[i].title}</strong> {STEPS[i].text}
      </button>
    </li>
  );

  return (
    <section
      className={`section band band--sage how${paused ? ' is-paused' : ''}${ready ? ' is-ready' : ''}`}
      aria-labelledby="how-h"
    >
      <div className="wrap">
        <h2 id="how-h" className="h2">
          {heading}
        </h2>
        <div className="how__grid">
          <div ref={stage} className="how__stage">
            <div className="how__scenes" aria-hidden="true">
              {/* One cartoon scene per step: they crossfade, and the active one gently animates. */}
              <div className="how__photos">
                {STEPS.map((s, i) => (
                  <div key={s.pill} className={`how__photo${i === current ? ' is-active' : ''}`}>
                    {near && <Scene index={i} />}
                  </div>
                ))}
                <span key={cycle} className="how__progress" onAnimationEnd={() => go(current + 1)} />
              </div>
              <div className="how__bill">
                <Bill step={bill} />
              </div>
            </div>
            <button
              className="how__toggle"
              type="button"
              aria-label={userPaused ? 'Play animation' : 'Pause animation'}
              onClick={() => setUserPaused((p) => !p)}
            >
              <svg className="icon icon--sm" aria-hidden="true" viewBox="0 0 24 24">
                {userPaused ? <path d="M7 4.5v15l12.5-7.5z" /> : <path d="M8 5v14M16 5v14" />}
              </svg>
            </button>
            {/* Phones: controls right under the bill, so it stays in view while the steps change. */}
            <div className="how__pills" aria-hidden="true">
              {STEPS.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={-1}
                  className={`how__pill${i === current ? ' is-active' : ''}`}
                  onClick={() => pick(i)}
                >
                  {s.pill}
                </button>
              ))}
            </div>
            <p className="how__caption" aria-hidden="true">
              <strong>{STEPS[current].title}</strong> {STEPS[current].text}
            </p>
            <p className="how__hint">Tap a step to see the bill.</p>
          </div>

          <div className="how__list">
            <ol className="steps how__steps">{[0, 1].map(stepButton)}</ol>
            <p className="how__fork">Then you decide:</p>
            <ul className="steps how__steps how__branches">{[2, 3].map(stepButton)}</ul>
          </div>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {announce}
        </p>
      </div>
    </section>
  );
}
