// The eight pages of the site. Each returns its <main> content.
import { appliances, OTHER_ISSUE } from './data.mjs';
import { applianceTiles, esc, howItWorks, icon, offer, picture, waText, waUrl } from './components.mjs';

const visitHref = (applianceId, issueId) =>
  `/request-a-visit/?appliance=${applianceId}${issueId ? `&issue=${issueId}` : ''}`;

/* ---------- Home ---------- */
const home = {
  path: '/',
  title: 'Doorstep appliance repair in Bengaluru · ₹199 inspection | NammaRepair.com',
  description:
    'Independent doorstep repair for washing machines, refrigerators and ACs in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead.',
  body: () => `
<section class="home-hero">
  <div class="home-hero__media">
    ${picture('homepage-hero', 'Illustration: appliance technician with a tool bag', {
      eager: true,
      sizes: '(min-width: 860px) 50vw, 62vw',
    })}
  </div>
  <div class="wrap home-hero__copy">
    <h1 class="h1 home-hero__title">Doorstep appliance repair, <span class="underline">Bengaluru</span></h1>
    <p class="lede">Independent repair service for your washing machine, refrigerator and AC.</p>
    ${offer('offer--hero')}
  </div>
</section>

<section class="section section--tight" aria-labelledby="tiles-h">
  <div class="wrap">
    <h2 id="tiles-h" class="h2">Repair &amp; service for your home appliances</h2>
    ${applianceTiles()}
  </div>
</section>

${howItWorks()}

<section class="section" aria-labelledby="next-h">
  <div class="wrap">
    <div class="panel">
      <h2 id="next-h" class="h2">Tell us what’s wrong</h2>
      <p>Pick your appliance and the issue, add your locality, and continue on WhatsApp. We’ll confirm the visit in chat.</p>
      <div class="btn-row">
        <a class="btn" href="/request-a-visit/">Request a visit ${icon('arrow', 'icon icon--sm')}</a>
        <a class="btn btn--ghost" href="/service-coverage/">${icon('pin', 'icon icon--sm')} Check your area</a>
      </div>
    </div>
  </div>
</section>`,
};

/* ---------- Appliance landing pages ---------- */
const appliancePage = (a) => ({
  path: a.path,
  title: `${a.metaTitle} | NammaRepair.com`,
  description: a.metaDescription,
  appliance: a.id,
  body: () => `
<section class="app-hero">
  <div class="app-hero__media">
    ${picture(a.image, a.imageAlt, { eager: true, sizes: '(min-width: 860px) 55vw, 100vw' })}
  </div>
  <div class="app-hero__panel">
    <h1 class="h1">${a.title} <span class="app-hero__city">in Bengaluru</span></h1>
    <p class="lede">${a.lede}</p>
    ${offer('offer--overlap')}
  </div>
</section>

<section class="section section--tight" aria-labelledby="issues-h">
  <div class="wrap">
    <h2 id="issues-h" class="h2">Common issues we fix</h2>
    <p class="muted">Tap your issue to request a visit.</p>
    <ul class="chips">
      ${[...a.issues, OTHER_ISSUE]
        .map(
          (i) => `<li><a class="chip" href="${visitHref(a.id, i.id)}">${icon(i.icon, 'icon icon--sm')}${i.label}</a></li>`
        )
        .join('')}
    </ul>
  </div>
</section>

${howItWorks()}

<section class="section" aria-labelledby="book-h">
  <div class="wrap">
    <div class="panel">
      <h2 id="book-h" class="h2">Book a visit for your ${a.phrase}</h2>
      <p>Tell us the issue and your locality or PIN code. We’ll confirm on WhatsApp whether we can visit, and when.</p>
      <div class="btn-row">
        <a class="btn" href="${visitHref(a.id)}">Request a visit ${icon('arrow', 'icon icon--sm')}</a>
        <a class="btn btn--ghost" href="/service-coverage/">${icon('pin', 'icon icon--sm')} Check your area</a>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="also-h">
  <div class="wrap">
    <h2 id="also-h" class="h2">We also repair</h2>
    ${applianceTiles(a.id)}
  </div>
</section>`,
});

/* ---------- Request a Visit ---------- */
const requestVisit = {
  path: '/request-a-visit/',
  title: 'Request a doorstep repair visit in Bengaluru | NammaRepair.com',
  description:
    'Tell us your appliance, the issue and your locality or PIN code, then confirm your doorstep visit with NammaRepair on WhatsApp.',
  body: (cfg) => `
<section class="page-hero">
  <div class="page-hero__media">
    ${picture('technician-inspection', 'Illustration: technician inspecting a front-load washing machine', {
      eager: true,
      sizes: '(min-width: 860px) 50vw, 100vw',
    })}
  </div>
  <div class="wrap page-hero__copy">
    <h1 class="h1">Request a visit</h1>
    <p class="lede">Tell us about your appliance and issue. We’ll take it from there.</p>
    ${offer('offer--inline')}
  </div>
</section>

<section class="section section--tight">
  <div class="wrap wrap--form">
    <form class="form" id="visit-form" novalidate>
      <div class="field">
        <label for="v-appliance">Appliance</label>
        <select id="v-appliance" name="appliance" required aria-describedby="v-appliance-err">
          <option value="">Choose an appliance</option>
          ${appliances.map((a) => `<option value="${a.id}">${a.name}</option>`).join('')}
        </select>
        <p class="field__error" id="v-appliance-err" hidden>Choose your appliance.</p>
      </div>
      <div class="field">
        <label for="v-issue">Issue</label>
        <select id="v-issue" name="issue" required aria-describedby="v-issue-err" disabled>
          <option value="">Choose an appliance first</option>
        </select>
        <p class="field__error" id="v-issue-err" hidden>Choose the issue.</p>
      </div>
      <div class="field">
        <label for="v-locality">Locality or PIN code</label>
        <input id="v-locality" name="locality" type="text" required autocomplete="postal-code"
          placeholder="e.g. Hebbal or 560024" aria-describedby="v-locality-err">
        <p class="field__error" id="v-locality-err" hidden>Enter your locality or PIN code.</p>
      </div>
      <button class="btn btn--block" type="submit">${icon('whatsapp')} Continue on WhatsApp</button>
      <p class="form__fine center">We’ll confirm availability and your visit in chat.</p>
    </form>
    <noscript><p class="panel">This form needs JavaScript. You can <a href="${waUrl(cfg, waText())}">message us on WhatsApp</a> or <a href="tel:${cfg.phone.tel}">call ${esc(cfg.phone.display)}</a>.</p></noscript>
  </div>
</section>`,
};

/* ---------- Service Coverage ---------- */
const coverage = {
  path: '/service-coverage/',
  title: 'Check service coverage in Bengaluru | NammaRepair.com',
  description: 'Share your Bengaluru locality or PIN code and check on WhatsApp whether NammaRepair can visit you.',
  body: (cfg) => `
<section class="page-hero">
  <div class="page-hero__media">
    ${picture('bengaluru-coverage', 'Illustration: Bengaluru streetscape', {
      eager: true,
      sizes: '(min-width: 860px) 50vw, 100vw',
    })}
  </div>
  <div class="wrap page-hero__copy">
    <h1 class="h1">Check service coverage</h1>
    <p class="lede">Share your area to check availability.</p>
    <p class="city-pill">${icon('pin')} Bengaluru</p>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap wrap--form">
    <form class="form" id="coverage-form" novalidate>
      <div class="field">
        <label for="c-locality">Locality or PIN code</label>
        <input id="c-locality" name="locality" type="text" required autocomplete="postal-code"
          placeholder="Enter your locality or PIN code" aria-describedby="c-locality-err">
        <p class="field__error" id="c-locality-err" hidden>Enter your locality or PIN code.</p>
      </div>
      <button class="btn btn--block" type="submit">${icon('whatsapp')} Check on WhatsApp</button>
      <p class="form__fine center">We’ll reply in chat to confirm whether we can visit.</p>
    </form>
    <noscript><p class="panel">This form needs JavaScript. You can <a href="${waUrl(cfg, 'Hi NammaRepair, do you cover my area?')}">message us on WhatsApp</a>.</p></noscript>
  </div>
</section>`,
};

/* ---------- About & Contact ---------- */
const about = {
  path: '/about/',
  title: 'About & contact | NammaRepair.com, Bengaluru',
  description:
    'NammaRepair.com is an independent doorstep repair service for washing machines, refrigerators and ACs in Bengaluru. Call, WhatsApp or request a callback.',
  body: (cfg) => `
<section class="about-hero">
  <div class="about-hero__media">
    ${picture('about-technician', 'Illustration: technician with a tool bag next to a washing machine', {
      eager: true,
      sizes: '(min-width: 860px) 55vw, 100vw',
    })}
  </div>
  <div class="about-hero__panel">
    <h1 class="h1">Independent appliance repair in Bengaluru</h1>
    <p class="lede">Doorstep repair for your washing machine, refrigerator and AC.</p>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    ${applianceTiles()}
  </div>
</section>

<section class="section" aria-labelledby="about-h">
  <div class="wrap prose">
    <h2 id="about-h" class="h2">About NammaRepair.com</h2>
    <p>NammaRepair.com is an independent appliance repair service in Bengaluru. We come to your home to diagnose and repair washing machines, refrigerators and ACs.</p>
    <p>We are not an authorised service centre for any appliance brand. If your appliance is still under the manufacturer’s warranty, check with the brand first, as a third-party repair may affect the warranty.</p>
    <p>Every visit starts with a ₹199 doorstep inspection. We share the repair estimate before starting any work. If you go ahead, the ₹199 is deducted from your repair bill. If you don’t, you pay only the ₹199.</p>
  </div>
</section>

<section class="section" id="contact" aria-labelledby="contact-h">
  <div class="wrap">
    <div class="panel panel--mint">
      <h2 id="contact-h" class="h2">Get in touch</h2>
      <p>Have a repair need or a question? Choose the way that suits you.</p>
      <ul class="contact-list">
        <li><a href="tel:${cfg.phone.tel}">${icon('phone')}<span><strong>Call</strong>${esc(cfg.phone.display)}</span></a></li>
        <li><a href="${waUrl(cfg, waText())}" data-whatsapp target="_blank" rel="noopener">${icon('whatsapp')}<span><strong>WhatsApp</strong>${esc(cfg.phone.display)}</span></a></li>
        <li><a href="#contact" data-open-callback>${icon('callback')}<span><strong>Request a callback</strong>We’ll call you back</span></a></li>
      </ul>
      ${cfg.hours ? `<p class="muted">Hours: ${esc(cfg.hours)}</p>` : ''}
    </div>
  </div>
</section>`,
};

/* ---------- Privacy Policy ---------- */
const privacy = {
  path: '/privacy-policy/',
  title: 'Privacy policy | NammaRepair.com',
  description: 'How NammaRepair.com handles the details you share when you request a callback, message us on WhatsApp or call.',
  body: (cfg) => `
<section class="wrap">
  <div class="privacy-hero">
    <h1 class="h1">Privacy policy</h1>
    ${picture('ac-alternate', '', { sizes: '(min-width: 860px) 40vw, 50vw', eager: true })}
  </div>
</section>

<section class="section section--tight">
  <div class="wrap prose">
    <p>This policy explains how NammaRepair.com handles the information you share with us when you request a callback, message us on WhatsApp or call us. Last updated ${esc(cfg.privacyUpdated)}.</p>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('callback')}</span>
      <div>
        <h2 class="h3">Callback requests</h2>
        <p>When you request a callback we collect your mobile number and, if you choose to share them, your appliance and locality. We use these details only to call you back and arrange your repair.</p>
      </div>
    </div>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('whatsapp')}</span>
      <div>
        <h2 class="h3">WhatsApp</h2>
        <p>The Request a Visit and Service Coverage pages don’t send anything to us directly. They open WhatsApp with a message you can review and edit before sending. When you message us, we see your WhatsApp number, name and what you send, and use them to understand your repair need, confirm coverage and schedule a visit. WhatsApp handles your messages under its own terms and privacy policy.</p>
      </div>
    </div>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('phone')}</span>
      <div>
        <h2 class="h3">Phone calls and visits</h2>
        <p>When you call us or book a visit, we use your number, address and appliance details to arrange and carry out the repair and to follow up on it.</p>
      </div>
    </div>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('shield')}</span>
      <div>
        <h2 class="h3">Analytics, advertising and cookies</h2>
        <p>This website does not use analytics, advertising tags, tracking pixels or cookies. Fonts and images are served from our own site. If we add analytics or advertising tools, we will update this policy first.</p>
      </div>
    </div>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('check')}</span>
      <div>
        <h2 class="h3">Sharing and keeping your details</h2>
        <p>We do not sell your details or share them for marketing. We keep them only as long as we need them to provide and follow up on your repair. You can ask us to delete them at any time.</p>
      </div>
    </div>

    <div class="policy-item">
      <span class="policy-item__icon">${icon('dots')}</span>
      <div>
        <h2 class="h3">Privacy questions</h2>
        <p>To ask about your information or to have it deleted, call <a href="tel:${cfg.phone.tel}">${esc(cfg.phone.display)}</a> or message us on <a href="${waUrl(cfg, 'Hi NammaRepair, I have a privacy question.')}">WhatsApp</a>.</p>
      </div>
    </div>
  </div>
</section>`,
};

export const pages = [home, ...appliances.map(appliancePage), requestVisit, coverage, about, privacy];
