// NammaRepair.com: menu, callback overlay, WhatsApp prefill, visit and coverage forms.
(() => {
  const NR = window.NR;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const byId = Object.fromEntries(NR.appliances.map((a) => [a.id, a]));

  const waUrl = (text) => `https://wa.me/${NR.whatsapp}?text=${encodeURIComponent(text)}`;
  const openWhatsApp = (text) => {
    // A new tab on desktop; on phones wa.me hands over to the WhatsApp app.
    // ('noopener' would make window.open return null, so detach the opener by hand.)
    const win = window.open(waUrl(text), '_blank');
    if (win) win.opener = null;
    else window.location.href = waUrl(text);
  };

  // Appliance and issue known on this page; the visit form updates these as the customer chooses.
  const context = { appliance: document.body.dataset.appliance || '', issue: '' };

  const contextText = () => {
    const a = byId[context.appliance];
    if (!a) return 'Hi NammaRepair, I need help with an appliance repair.';
    const issue = a.issues.find((i) => i.id === context.issue);
    return `Hi NammaRepair, I need help with my ${a.phrase}.${issue ? `\nIssue: ${issue.label}` : ''}`;
  };
  const refreshWhatsAppLinks = () => {
    $$('[data-whatsapp]').forEach((link) => (link.href = waUrl(contextText())));
  };

  /* ---------- Menu ---------- */
  const menuBtn = $('.menu-btn');
  const nav = $('#site-nav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.hidden = !open;
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(nav.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !nav.hidden) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* ---------- Field validation helpers ---------- */
  const showError = (field, message) => {
    const err = document.getElementById(field.getAttribute('aria-describedby'));
    if (message) {
      if (err) { err.textContent = message; err.hidden = false; }
      field.setAttribute('aria-invalid', 'true');
    } else {
      if (err) err.hidden = true;
      field.removeAttribute('aria-invalid');
    }
  };
  const requireValue = (field, message) => {
    const ok = field.value.trim() !== '';
    showError(field, ok ? '' : message);
    return ok;
  };

  /* ---------- Callback overlay ---------- */
  const dialog = $('#callback');
  const cbForm = $('#callback-form');
  const formView = $('[data-callback-form-view]');
  const doneView = $('[data-callback-done-view]');
  const cbError = $('[data-callback-error]');
  const mobile = $('#cb-mobile');
  let opener = null;

  const normaliseMobile = (value) => {
    const digits = value.replace(/[\s\-()]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '');
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  };

  const openCallback = (trigger) => {
    opener = trigger;
    formView.hidden = false;
    doneView.hidden = true;
    cbError.hidden = true;
    if (context.appliance) $('#cb-appliance').value = context.appliance;
    dialog.showModal();
    mobile.focus();
  };
  const closeCallback = () => dialog.close();
  dialog.addEventListener('close', () => opener && opener.focus());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeCallback(); // backdrop click
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-callback]');
    if (trigger) {
      e.preventDefault();
      openCallback(trigger);
    }
    if (e.target.closest('[data-close-callback]')) closeCallback();
  });

  mobile.addEventListener('input', () => {
    if (mobile.getAttribute('aria-invalid')) showError(mobile, normaliseMobile(mobile.value) ? '' : 'Enter a 10-digit Indian mobile number.');
  });

  cbForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    cbError.hidden = true;
    const number = normaliseMobile(mobile.value);
    if (!number) {
      showError(mobile, 'Enter a 10-digit Indian mobile number.');
      mobile.focus();
      return;
    }
    showError(mobile, '');

    const submit = cbForm.querySelector('[type=submit]');
    const failed = (msg) => {
      cbError.innerHTML = msg;
      cbError.hidden = false;
      submit.disabled = false;
      submit.textContent = 'Request callback';
    };

    if (!NR.callbackEndpoint) {
      failed('Callback requests aren’t available right now. Please call us or message us on WhatsApp.');
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      const res = await fetch(NR.callbackEndpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          mobile: `+91${number}`,
          appliance: $('#cb-appliance').value || null,
          locality: $('#cb-locality').value.trim() || null,
          page: location.pathname,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      console.error('Callback request failed', err);
      failed('We couldn’t send your request. Please try again, or call us or message us on WhatsApp.');
      return;
    }

    // Confirm only after the server accepted the request.
    submit.disabled = false;
    submit.textContent = 'Request callback';
    cbForm.reset();
    $('[data-callback-number]').textContent = `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
    formView.hidden = true;
    doneView.hidden = false;
    doneView.focus();
  });

  /* ---------- Request a Visit ---------- */
  const visitForm = $('#visit-form');
  if (visitForm) {
    const applianceSel = $('#v-appliance');
    const issueSel = $('#v-issue');
    const locality = $('#v-locality');

    const fillIssues = (applianceId, selected = '') => {
      const a = byId[applianceId];
      issueSel.innerHTML = a
        ? `<option value="">Choose the issue</option>` +
          a.issues.map((i) => `<option value="${i.id}">${i.label}</option>`).join('')
        : `<option value="">Choose an appliance first</option>`;
      issueSel.disabled = !a;
      if (a && a.issues.some((i) => i.id === selected)) issueSel.value = selected;
    };

    const params = new URLSearchParams(location.search);
    const preApp = params.get('appliance');
    if (byId[preApp]) {
      applianceSel.value = preApp;
      fillIssues(preApp, params.get('issue') || '');
      context.appliance = preApp;
      context.issue = issueSel.value;
    }
    refreshWhatsAppLinks();

    applianceSel.addEventListener('change', () => {
      fillIssues(applianceSel.value);
      context.appliance = applianceSel.value;
      context.issue = '';
      showError(applianceSel, '');
      refreshWhatsAppLinks();
    });
    issueSel.addEventListener('change', () => {
      context.issue = issueSel.value;
      showError(issueSel, '');
      refreshWhatsAppLinks();
    });

    visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const checks = [
        requireValue(applianceSel, 'Choose your appliance.'),
        issueSel.disabled ? (showError(issueSel, ''), true) : requireValue(issueSel, 'Choose the issue.'),
        requireValue(locality, 'Enter your locality or PIN code.'),
      ];
      const firstBad = [applianceSel, issueSel, locality][checks.indexOf(false)];
      if (firstBad) return firstBad.focus();

      const a = byId[applianceSel.value];
      const issue = a.issues.find((i) => i.id === issueSel.value);
      openWhatsApp(
        `Hi NammaRepair, I’d like to book a doorstep visit.\n` +
          `Appliance: ${a.name}\nIssue: ${issue.label}\nLocality / PIN: ${locality.value.trim()}`
      );
    });
  }

  /* ---------- How it works: motion graphic ---------- */
  // The active step's progress bar is a CSS animation; when it ends we move to the next scene.
  // Pausing it (button, hover, off-screen) therefore pauses the whole sequence in step.
  $$('[data-how]').forEach((how) => {
    const scenes = $$('.scene', how);
    const items = $$('.how__steps li', how);
    const toggle = $('.how__toggle', how);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let userPaused = false;
    let offscreen = false;

    const show = (i) => {
      current = (i + scenes.length) % scenes.length;
      scenes.forEach((s, n) => s.classList.toggle('is-active', n === current));
      items.forEach((li, n) => {
        li.classList.toggle('is-active', n === current);
        $('.how__step', li).setAttribute('aria-pressed', String(n === current));
      });
      // Restart this step's animations.
      const bar = $('.how__progress', items[current]);
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
      scenes[current].querySelectorAll('*').forEach((el) => {
        el.style.animation = 'none';
        void el.getBoundingClientRect();
        el.style.animation = '';
      });
    };

    const syncPaused = () => {
      how.classList.toggle('is-paused', userPaused || offscreen);
      toggle.setAttribute('aria-label', userPaused ? 'Play animation' : 'Pause animation');
    };

    items.forEach((li, n) => {
      $('.how__progress', li).addEventListener('animationend', () => show(n + 1));
      $('.how__step', li).addEventListener('click', () => show(n));
    });

    if (!reduced.matches) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        userPaused = !userPaused;
        syncPaused();
      });
      new IntersectionObserver(([entry]) => {
        offscreen = !entry.isIntersecting;
        syncPaused();
      }, { threshold: 0.25 }).observe(how);
    }
    show(0);
  });

  /* ---------- Service Coverage ---------- */
  const coverageForm = $('#coverage-form');
  if (coverageForm) {
    const locality = $('#c-locality');
    coverageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!requireValue(locality, 'Enter your locality or PIN code.')) return locality.focus();
      openWhatsApp(`Hi NammaRepair, do you provide service in my area?\nLocality / PIN: ${locality.value.trim()}`);
    });
  }
})();
