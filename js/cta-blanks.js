/* =========================================================
   Fill-in-the-blanks contact form
   Builds a message from the sentence and opens WhatsApp or email.
   No backend needed.
   ========================================================= */
(() => {
  const variant = document.querySelector('.cta-blanks');
  if (!variant) return;
  /* ---- SETTINGS ---- */
  const WA_NUMBER = variant.dataset.waNumber; // your WhatsApp number: country code + number, digits only
  const MAIL_TO = variant.dataset.email; // your email

  const $ = (s) => variant.querySelector(s);
  // ===== fill-in-the-blanks contact form =====
  const ml = $('#ml');
  const mlReq = ['#mlName', '#mlEmail', '#mlPhone'].map((q) => $(q)); // required blanks
  const customService = $('#mlSvcOther');
  const requiredBlanks = () => ($('#mlSvc').value === 'other' ? [...mlReq, customService] : mlReq);
  // validation rules for the required blanks
  const RULES = {
    mlSvcOther: (v) => v.length >= 2 || 'Please describe the service you need',
    mlName: (v) =>
      v.replace(/[^a-zA-Z\u0900-\u097F]/g, '').length >= 2 || 'Please enter your full name',
    mlEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Please enter a valid email',
    mlPhone: (v) =>
      /^\+?\d{10,15}$/.test(v.replace(/[\s()-]/g, '')) ||
      'Please enter a valid phone number, e.g. +91 98765 43210',
  };
  // inputs grow with what you type
  const meas = document.createElement('canvas').getContext('2d');
  const fit = (i) => {
    const cs = getComputedStyle(i);
    meas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = meas.measureText(i.value || i.placeholder).width;
    i.style.width = Math.ceil(w + parseFloat(cs.fontSize) * 0.35) + 'px';
  };
  const mlInputs = [...variant.querySelectorAll('#mlForm .ml-in')].filter((i) => i.id !== 'mlMore');
  const fitSel = (sel) => {
    const cs = getComputedStyle(sel);
    meas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    sel.style.width =
      Math.ceil(
        meas.measureText(sel.options[sel.selectedIndex].text).width + parseFloat(cs.fontSize) * 1.1,
      ) + 'px';
  };
  const mlMsg = () => {
    const v = (id) => $(id).value.trim();
    return (
      `Hi Mighty Warners! My name is ${v('#mlName')}${v('#mlCo') ? ` and I work at ${v('#mlCo')}` : ''}. ` +
      `I'm looking for help with ${$('#mlSvc').value === 'other' ? v('#mlSvcOther') : $('#mlSvc').value}, with a budget of around ${$('#mlBudget').value.replace('— ', '')}, and I'd like to start ${$('#mlWhen').value}. ` +
      `You can email me at ${v('#mlEmail')} or call me on ${v('#mlPhone')}.` +
      (v('#mlMore') ? `\n\nP.S. ${v('#mlMore')}` : '')
    );
  };
  const mlUpdate = () => {
    const other = $('#mlSvc').value === 'other';
    customService.hidden = !other;
    customService.disabled = !other;
    customService.required = other;
    if (!other) customService.classList.remove('bad');
    const mlBlanks = requiredBlanks();
    mlInputs.forEach(fit);
    variant.querySelectorAll('#mlForm .ml-sel').forEach(fitSel);
    variant
      .querySelectorAll('#mlForm .ml-in,#mlForm .ml-sel')
      .forEach((el) =>
        el.classList.toggle(
          'ok',
          !!el.value.trim() && (el.tagName === 'SELECT' ? el.dataset.touched : true),
        ),
      );
    const n = mlBlanks.filter((i) => i.value.trim() && RULES[i.id](i.value.trim()) === true).length;
    $('#mlFill').style.width = (n / mlBlanks.length) * 100 + '%';
    $('#mlCount').textContent =
      n === mlBlanks.length
        ? 'All set — pick how to send it'
        : `${n} of ${mlBlanks.length} required blanks filled`;
    const text = encodeURIComponent(mlMsg());
    $('#mlWa').href = `https://wa.me/${WA_NUMBER}?text=${text}`;
    $('#mlMail').href =
      `mailto:${MAIL_TO}?subject=${encodeURIComponent('New project enquiry — ' + ($('#mlName').value.trim() || 'website'))}&body=${text}`;
  };
  variant.querySelectorAll('#mlForm .ml-in').forEach((i) =>
    i.addEventListener('input', () => {
      i.classList.remove('bad');
      mlUpdate();
    }),
  );
  variant.querySelectorAll('#mlForm .ml-sel').forEach((s) =>
    s.addEventListener('change', () => {
      s.dataset.touched = 1;
      mlUpdate();
      if (s.id === 'mlSvc' && s.value === 'other') customService.focus({ preventScroll: true });
    }),
  );
  const toast = (t) => {
    const el = $('#mlToast');
    el.textContent = t;
    el.classList.add('on');
    setTimeout(() => el.classList.remove('on'), 3200);
  };
  ['#mlWa', '#mlMail'].forEach((id) =>
    $(id).addEventListener('click', (e) => {
      const bad = requiredBlanks()
        .map((i) => [
          i,
          i.value.trim()
            ? RULES[i.id](i.value.trim())
            : `${i.getAttribute('aria-label')} is required`,
        ])
        .filter(([, r]) => r !== true);
      if (bad.length) {
        e.preventDefault();
        bad.forEach(([i]) => {
          i.classList.remove('bad');
          void i.offsetWidth;
          i.classList.add('bad');
        });
        bad[0][0].focus();
        toast(bad[0][1]);
        return;
      }
      mlUpdate();
      toast(
        id === '#mlWa'
          ? 'Opening WhatsApp — just hit send ✓'
          : 'Opening your email app — just hit send ✓',
      );
    }),
  );
  $('#mlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#mlWa').click();
  });
  // the sentence types itself in, word by word, when it scrolls into view
  variant.classList.add('ml-animated');
  let k = 0;
  [...ml.childNodes].forEach((nd) => {
    if (nd.nodeType === 3) {
      const f = document.createDocumentFragment();
      nd.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) {
          f.append(' ');
          return;
        }
        const sp = document.createElement('span');
        sp.className = 't';
        sp.style.setProperty('--k', k++);
        sp.textContent = w;
        f.append(sp);
      });
      nd.replaceWith(f);
    } else if (nd.nodeType === 1) nd.style.setProperty('--k', k++);
  });
  new IntersectionObserver(
    ([e], o) => {
      if (e.isIntersecting) {
        ml.classList.add('go');
        o.disconnect();
      }
    },
    { threshold: 0.3 },
  ).observe(ml);
  mlUpdate();
  document.fonts && document.fonts.ready.then(mlUpdate);
})();
