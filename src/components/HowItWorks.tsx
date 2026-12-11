'use client';

// "How the ₹199 inspection works": four looping scenes beside the step list.
// The active step's progress bar is a CSS animation; when it ends we show the next scene,
// so pausing it (button or off-screen) pauses the whole sequence in step.
import { Fragment, useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

const STEPS: [string, string][] = [
  ['We visit and diagnose.', '₹199 covers the doorstep visit and the diagnosis.'],
  ['You get the estimate first.', 'We share the repair estimate before any work starts.'],
  ['Go ahead, and the ₹199 is credited.', 'We deduct it from your repair bill.'],
  ['Decide not to repair?', 'You pay only the ₹199 inspection.'],
];

const Bar = ({ w }: { w: string }) => <i className="bar" style={{ '--w': w } as React.CSSProperties} />;
const Row = ({ label, value, className = '' }: { label: React.ReactNode; value: React.ReactNode; className?: string }) => (
  <div className={`bill__row ${className}`}>
    <span>{label}</span>
    <span>{value}</span>
  </div>
);

function SceneVisit() {
  return (
    <>
      <svg className="scene__svg" viewBox="0 0 320 240">
        <path d="M20 204h280" stroke="rgba(16,46,43,.18)" strokeWidth="2" strokeLinecap="round" />
        <path d="M48 202V118a36 36 0 0 1 72 0v84z" fill="#073b31" />
        <path className="a-door" d="M54 202V119a30 30 0 0 1 60 0v83z" fill="#fffdf8" stroke="#073b31" strokeWidth="2" />
        <circle className="a-door" cx="104" cy="164" r="3" fill="#073b31" />
        <rect x="36" y="202" width="96" height="9" rx="4.5" fill="#f4b400" />
        <g className="a-bag">
          <rect x="132" y="176" width="44" height="28" rx="6" fill="#073b31" />
          <path d="M144 176v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6" fill="none" stroke="#073b31" strokeWidth="4" />
          <rect x="132" y="184" width="44" height="4" fill="#2fc48a" />
        </g>
        <g>
          <rect x="200" y="104" width="88" height="100" rx="10" fill="#fff" stroke="#073b31" strokeWidth="3" />
          <path d="M200 124h88" stroke="#073b31" strokeWidth="3" />
          <circle cx="214" cy="114" r="3" fill="#2fc48a" />
          <path d="M232 114h44" stroke="#073b31" strokeWidth="3" strokeLinecap="round" />
          <circle cx="244" cy="163" r="27" fill="#e3f8ec" stroke="#073b31" strokeWidth="3" />
        </g>
        <g className="a-lens">
          <circle cx="244" cy="163" r="16" fill="rgba(255,255,255,.5)" stroke="#073b31" strokeWidth="5" />
          <path d="m256 175 14 14" stroke="#073b31" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="a-tick">
          <circle cx="284" cy="104" r="16" fill="#2fc48a" />
          <path d="m276 104 6 6 10-11" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <p className="scene__tag a-pop">₹199 · visit + diagnosis</p>
    </>
  );
}

const SCENES = [
  <SceneVisit key="visit" />,
  <div key="estimate" className="bill a-rise">
    <p className="bill__title">Repair estimate</p>
    <Row className="a-line" label={<Bar w="70%" />} value={<Bar w="40px" />} />
    <Row className="a-line" label={<Bar w="52%" />} value={<Bar w="34px" />} />
    <Row className="a-line" label={<Bar w="62%" />} value={<Bar w="44px" />} />
    <p className="bill__chip a-pop">
      <Icon name="check" className="icon icon--sm" /> Shared before any work starts
    </p>
  </div>,
  <div key="credit" className="bill a-rise">
    <p className="bill__title">Your repair bill</p>
    <Row label="Repair" value={<Bar w="48px" />} />
    <Row label="Inspection" value="₹199" />
    <Row className="bill__row--credit a-slide" label="Inspection credit" value="−₹199" />
    <Row className="bill__row--total a-pulse" label="You pay" value="Repair only" />
  </div>,
  <div key="decline" className="bill a-rise">
    <p className="bill__title">Not going ahead?</p>
    <Row className="bill__row--declined" label="Repair" value={<Bar w="48px" />} />
    <Row label="Inspection" value="₹199" />
    <Row className="bill__row--total a-pulse" label="You pay" value="₹199" />
  </div>,
];

export function HowItWorks({ heading = 'How the ₹199 inspection works' }: { heading?: string }) {
  const section = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [cycle, setCycle] = useState(0); // remounts the active scene so its animations replay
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
    setCurrent((i + SCENES.length) % SCENES.length);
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
              {SCENES.map((scene, i) => (
                <div key={i} className={`scene${i === current ? ' is-active' : ''}`}>
                  <Fragment key={i === current ? cycle : 'idle'}>{scene}</Fragment>
                </div>
              ))}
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
