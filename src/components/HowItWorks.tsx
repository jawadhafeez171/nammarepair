'use client';

// "How the ₹199 inspection works": one bill that fills in as the steps play.
// The active step's progress bar is a CSS animation; when it ends we move to the next step,
// so pausing it (button or off-screen) pauses the whole sequence in step.
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

const STEPS: [string, string][] = [
  ['We visit and diagnose.', '₹199 covers the doorstep visit and the diagnosis.'],
  ['You get the estimate first.', 'We share the repair estimate before any work starts.'],
  ['Go ahead, and the ₹199 is credited.', 'We deduct it from your repair bill.'],
  ['Decide not to repair?', 'You pay only the ₹199 inspection.'],
];

// What the bill shows at each step.
const STATUS = ['Visit & diagnosis', 'Estimate shared', 'Going ahead', 'Not repairing'];
const TOTAL = ['₹199', 'Your call', 'Repair only', '₹199'];

function Bill({ step }: { step: number }) {
  return (
    <div className={`ledger is-s${step}`}>
      <div className="ledger__head">
        <p className="ledger__title">Your repair bill</p>
        <p key={step} className="ledger__status">
          {step === 2 && <Icon name="check" className="icon icon--sm" />}
          {STATUS[step]}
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
              Repair estimate<small>Shared before any work starts</small>
            </span>
            <i className="ledger__bar" />
          </div>
        </div>
      </div>

      <div className="ledger__slot ledger__slot--credit">
        <div>
          <div className="ledger__row ledger__row--credit">
            <span>Inspection credit</span>
            <span>−₹199</span>
          </div>
        </div>
      </div>

      <div className="ledger__total">
        <span>You pay</span>
        <span key={step} className="ledger__amount">
          {TOTAL[step]}
        </span>
      </div>
    </div>
  );
}

export function HowItWorks({ heading = 'How the ₹199 inspection works' }: { heading?: string }) {
  const section = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the progress bar when a step is picked
  const [userPaused, setUserPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    setCanAnimate(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0.25 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  const show = (i: number) => {
    setCurrent((i + STEPS.length) % STEPS.length);
    setCycle((c) => c + 1);
  };
  const paused = userPaused || offscreen;

  return (
    <section ref={section} className={`section how${paused ? ' is-paused' : ''}`} aria-labelledby="how-h">
      <div className="wrap">
        <h2 id="how-h" className="h2">
          {heading}
        </h2>
        <div className="how__grid">
          <div className="how__stage">
            <div className="how__scenes" aria-hidden="true">
              <Bill step={current} />
            </div>
            {canAnimate && (
              <button
                className="how__toggle"
                type="button"
                aria-label={userPaused ? 'Play animation' : 'Pause animation'}
                onClick={() => setUserPaused((p) => !p)}
              >
                <svg className="icon icon--sm" aria-hidden="true" viewBox="0 0 24 24">
                  {paused && userPaused ? <path d="M7 4.5v15l12.5-7.5z" /> : <path d="M8 5v14M16 5v14" />}
                </svg>
              </button>
            )}
          </div>
          <ol className="steps how__steps">
            {STEPS.map(([title, text], i) => (
              <li key={i} className={i === current ? 'is-active' : undefined}>
                <button type="button" className="how__step" aria-pressed={i === current} onClick={() => show(i)}>
                  <strong>{title}</strong> {text}
                  {i === current && (
                    <span key={cycle} className="how__progress" onAnimationEnd={() => show(i + 1)} />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
