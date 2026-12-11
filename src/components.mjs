// Shared markup used by every page.
import { appliances, byId } from './data.mjs';

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- Icons (24×24, stroke) ---------- */
const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  phone:
    '<path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  callback:
    '<path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/><path d="M14.5 5.5a4.5 4.5 0 0 1 4 4M14.5 1.5a8.5 8.5 0 0 1 8 8"/>',
  whatsapp:
    '<path d="M3.5 20.5 4.9 16A8.6 8.6 0 1 1 8 19.2z"/><path d="M9.2 8.3c-.4 2.9 3 6.6 6.4 6.6l.9-1.5-2-1.1-1 .8c-1.2-.5-2.1-1.4-2.6-2.6l.8-1-1-2z" stroke-width="1.4"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  drop: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',
  drain: '<path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M5 20h14"/>',
  spin: '<path d="M20 11A8 8 0 0 0 5.6 6.2M4 3v4h4M4 13a8 8 0 0 0 14.4 4.8M20 21v-4h-4"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0zM12 11v6"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  shield: '<path d="M12 3 19 6v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
};

export const sprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
    .join('')}</svg>`;

export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

/* ---------- Images ---------- */
const DIMENSIONS = {
  'homepage-hero': [[560, 700], [1120, 1399]],
};
export function picture(name, alt, { sizes = '100vw', eager = false, cls = '' } = {}) {
  const set = DIMENSIONS[name] || [[640, 427], [1280, 853]];
  const [[w, h]] = set;
  const srcset = set.map(([sw]) => `/assets/img/${name}-${sw}.webp ${sw}w`).join(', ');
  return `<img class="${cls}" src="/assets/img/${name}-${set[set.length - 1][0]}.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${
    eager ? ' fetchpriority="high"' : ' loading="lazy"'
  } decoding="async">`;
}

/* ---------- Contact helpers ---------- */
export const waUrl = (cfg, text) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;

export function waText(applianceId, issueLabel) {
  const a = byId[applianceId];
  if (!a) return 'Hi NammaRepair, I need help with an appliance repair.';
  return `Hi NammaRepair, I need help with my ${a.phrase}.${issueLabel ? `\nIssue: ${issueLabel}` : ''}`;
}

/* ---------- Offer card ---------- */
export const offer = (variant = '') => `
<div class="offer ${variant}">
  <p class="offer__price"><span class="offer__amount">₹199</span><span class="offer__label">doorstep inspection</span></p>
  <p class="offer__note">Visit fee credited toward repair</p>
</div>`;

/* ---------- How the ₹199 works ---------- */
const STEPS = [
  ['We visit and diagnose.', '₹199 covers the doorstep visit and the diagnosis.'],
  ['You get the estimate first.', 'We share the repair estimate before any work starts.'],
  ['Go ahead, and the ₹199 is credited.', 'We deduct it from your repair bill.'],
  ['Decide not to repair?', 'You pay only the ₹199 inspection.'],
];

// Scene 1: door opens, tool bag arrives, magnifier checks the appliance, tick.
const sceneVisit = `
<svg class="scene__svg" viewBox="0 0 320 240">
  <path d="M20 204h280" stroke="rgba(16,46,43,.18)" stroke-width="2" stroke-linecap="round"/>
  <path d="M48 202V118a36 36 0 0 1 72 0v84z" fill="#073b31"/>
  <path class="a-door" d="M54 202V119a30 30 0 0 1 60 0v83z" fill="#fffdf8" stroke="#073b31" stroke-width="2"/>
  <circle class="a-door" cx="104" cy="164" r="3" fill="#073b31"/>
  <rect x="36" y="202" width="96" height="9" rx="4.5" fill="#2fc48a"/>
  <g class="a-bag">
    <rect x="132" y="176" width="44" height="28" rx="6" fill="#073b31"/>
    <path d="M144 176v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6" fill="none" stroke="#073b31" stroke-width="4"/>
    <rect x="132" y="184" width="44" height="4" fill="#2fc48a"/>
  </g>
  <g>
    <rect x="200" y="104" width="88" height="100" rx="10" fill="#fff" stroke="#073b31" stroke-width="3"/>
    <path d="M200 124h88" stroke="#073b31" stroke-width="3"/>
    <circle cx="214" cy="114" r="3" fill="#2fc48a"/>
    <path d="M232 114h44" stroke="#073b31" stroke-width="3" stroke-linecap="round"/>
    <circle cx="244" cy="163" r="27" fill="#e3f8ec" stroke="#073b31" stroke-width="3"/>
  </g>
  <g class="a-lens">
    <circle cx="244" cy="163" r="16" fill="rgba(255,255,255,.5)" stroke="#073b31" stroke-width="5"/>
    <path d="m256 175 14 14" stroke="#073b31" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g class="a-tick">
    <circle cx="284" cy="104" r="16" fill="#2fc48a"/>
    <path d="m276 104 6 6 10-11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
<p class="scene__tag a-pop">₹199 · visit + diagnosis</p>`;

const bill = (title, rows, foot) => `
<div class="bill a-rise">
  <p class="bill__title">${title}</p>
  ${rows.join('')}
  ${foot}
</div>`;
const row = (label, value, cls = '') => `<div class="bill__row ${cls}"><span>${label}</span><span>${value}</span></div>`;
const amountBar = (w) => `<i class="bar" style="--w:${w}"></i>`;

const scenes = [
  sceneVisit,
  bill(
    'Repair estimate',
    [
      row(amountBar('70%'), amountBar('40px'), 'a-line'),
      row(amountBar('52%'), amountBar('34px'), 'a-line'),
      row(amountBar('62%'), amountBar('44px'), 'a-line'),
    ],
    `<p class="bill__chip a-pop">${icon('check', 'icon icon--sm')} Shared before any work starts</p>`
  ),
  bill(
    'Your repair bill',
    [
      row('Repair', amountBar('48px')),
      row('Inspection', '₹199'),
      row('Inspection credit', '−₹199', 'bill__row--credit a-slide'),
    ],
    row('You pay', 'Repair only', 'bill__row--total a-pulse')
  ),
  bill(
    'Not going ahead?',
    [row('Repair', amountBar('48px'), 'bill__row--declined'), row('Inspection', '₹199')],
    row('You pay', '₹199', 'bill__row--total a-pulse')
  ),
];

export const howItWorks = (heading = 'How the ₹199 inspection works') => `
<section class="section how" aria-labelledby="how-h" data-how>
  <div class="wrap">
    <h2 id="how-h" class="h2">${heading}</h2>
    <div class="how__grid">
      <div class="how__stage">
        <div class="how__scenes" aria-hidden="true">
          ${scenes.map((s, i) => `<div class="scene${i === 0 ? ' is-active' : ''}">${s}</div>`).join('')}
        </div>
        <button class="how__toggle" type="button" aria-label="Pause animation" hidden>
          <svg class="icon icon--sm" aria-hidden="true" viewBox="0 0 24 24"><path class="how__pause" d="M8 5v14M16 5v14"/><path class="how__play" d="M7 4.5v15l12.5-7.5z"/></svg>
        </button>
      </div>
      <ol class="steps how__steps">
        ${STEPS.map(
          ([title, text], i) => `<li${i === 0 ? ' class="is-active"' : ''}>
          <button type="button" class="how__step" data-step="${i}"><strong>${title}</strong> ${text}<span class="how__progress"></span></button>
        </li>`
        ).join('')}
      </ol>
    </div>
  </div>
</section>`;

/* ---------- Appliance tiles ---------- */
export const applianceTiles = (exclude) => `
<ul class="tiles">
  ${appliances
    .filter((a) => a.id !== exclude)
    .map(
      (a) => `<li><a class="tile" href="${a.path}">
      ${picture(a.image, '', { sizes: '(min-width: 960px) 320px, 34vw' })}
      <span class="tile__label">${a.name}${icon('chevron', 'icon icon--sm')}</span>
    </a></li>`
    )
    .join('')}
</ul>`;

/* ---------- Header and navigation ---------- */
export const NAV = [
  ['/', 'Home'],
  ['/washing-machine-repair/', 'Washing machine repair'],
  ['/refrigerator-repair/', 'Refrigerator repair'],
  ['/ac-repair/', 'AC repair'],
  ['/request-a-visit/', 'Request a visit'],
  ['/service-coverage/', 'Service coverage'],
  ['/about/', 'About & contact'],
  ['/privacy-policy/', 'Privacy policy'],
];

export const header = (path) => `
<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="brand" href="/" aria-label="NammaRepair.com, home">
      <img src="/assets/img/logo.svg" width="36" height="36" alt="">
      <span class="brand__text"><span class="brand__name"><span class="brand__namma">Namma</span>Repair</span><span class="brand__tagline">Doorstep appliance repair · <b>Bengaluru</b></span></span>
    </a>
    <a class="btn btn--small header-cta" href="/request-a-visit/">Request a visit</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">
      ${icon('menu')}<span class="visually-hidden">Menu</span>
    </button>
  </div>
  <nav id="site-nav" class="site-nav" aria-label="Main" hidden>
    <ul class="wrap">
      ${NAV.map(
        ([href, label]) =>
          `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`
      ).join('')}
    </ul>
  </nav>
</header>`;

export const footer = () => `
<footer class="site-footer">
  <div class="wrap">
    <p class="site-footer__brand">NammaRepair.com</p>
    <p>Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. We are not an authorised service centre for any appliance brand.</p>
    <ul class="site-footer__links">
      ${NAV.slice(1).map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}
    </ul>
    <p class="site-footer__small">© ${new Date().getFullYear()} NammaRepair.com</p>
  </div>
</footer>`;

/* ---------- Floating contact bar ---------- */
export const contactBar = (cfg, applianceId) => `
<nav class="contact-bar" aria-label="Contact us">
  <div class="contact-bar__inner">
    <a class="contact-bar__side" href="/about/#contact" data-open-callback>
      ${icon('callback')}<span>Request a<br>callback</span>
    </a>
    <a class="contact-bar__call" href="tel:${cfg.phone.tel}" aria-label="Call NammaRepair">
      ${icon('phone', 'icon icon--filled')}<span aria-hidden="true">Call</span>
    </a>
    <a class="contact-bar__side contact-bar__side--wa" href="${waUrl(cfg, waText(applianceId))}" data-whatsapp target="_blank" rel="noopener">
      ${icon('whatsapp')}<span>WhatsApp</span>
    </a>
  </div>
</nav>`;

/* ---------- Callback overlay ---------- */
export const callbackDialog = (cfg) => `
<dialog class="dialog" id="callback" aria-labelledby="callback-title">
  <div class="dialog__body">
    <button class="dialog__close" type="button" data-close-callback>${icon('close')}<span class="visually-hidden">Close</span></button>
    <div data-callback-form-view>
      <h2 id="callback-title" class="h2">Request a callback</h2>
      <p class="muted">Share your number and we’ll call you back to discuss the repair.</p>
      <form class="form" id="callback-form" novalidate>
        <div class="field">
          <label for="cb-mobile">Mobile number <span class="req" aria-hidden="true">*</span></label>
          <input id="cb-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" required
            placeholder="10-digit mobile number" aria-describedby="cb-mobile-err">
          <p class="field__error" id="cb-mobile-err" hidden>Enter a 10-digit Indian mobile number.</p>
        </div>
        <div class="field">
          <label for="cb-appliance">Appliance <span class="opt">(optional)</span></label>
          <select id="cb-appliance" name="appliance">
            <option value="">Choose an appliance</option>
            ${appliances.map((a) => `<option value="${a.id}">${a.name}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="cb-locality">Locality <span class="opt">(optional)</span></label>
          <input id="cb-locality" name="locality" type="text" autocomplete="address-level3" placeholder="e.g. HSR Layout, Koramangala">
        </div>
        <p class="form__status" role="alert" data-callback-error hidden></p>
        <button class="btn btn--block" type="submit">Request callback</button>
        <p class="form__fine">By submitting, you agree to be contacted about your repair. See our <a href="/privacy-policy/">privacy policy</a>.</p>
      </form>
    </div>
    <div class="dialog__done" data-callback-done-view hidden tabindex="-1">
      <span class="done-mark">${icon('check')}</span>
      <h2 class="h2">Request received</h2>
      <p>We’ll call you on <strong data-callback-number></strong>.</p>
      <p class="muted">Need help sooner? Call <a href="tel:${cfg.phone.tel}">${esc(cfg.phone.display)}</a>.</p>
      <button class="btn btn--block" type="button" data-close-callback>Done</button>
    </div>
  </div>
</dialog>`;
