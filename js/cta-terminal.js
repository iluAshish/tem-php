/* =========================================================
   Terminal-style contact form — a CLI wizard that sends the
   brief to WhatsApp or email. No libraries, no backend.
   ========================================================= */
(() => {
  const terminal = document.querySelector('.terminal-cta');
  if (!terminal) return;
  /* ======= SETTINGS ======= */
  const WA_NUMBER = terminal.dataset.waNumber; // your WhatsApp number (country code + number, digits only)
  const MAIL_TO = terminal.dataset.email; // your email
  /* questions: text answers or choice lists */
  const Q = [
    {
      key: 'name',
      q: "What's your name?",
      type: 'text',
      req: true,
      ph: 'e.g. Ashish Kumar',
      check: (v) =>
        v.replace(/[^a-zA-Z\u0900-\u097F]/g, '').length >= 2 || 'please enter your full name',
    },
    { key: 'company', q: 'Company or brand?', type: 'text', req: false, ph: 'press enter to skip' },
    {
      key: 'service',
      q: 'What do you need?',
      type: 'choice',
      opts: [
        'Website / e-commerce',
        'Social media marketing',
        'Performance ads',
        'Custom app / software',
        'Business automation',
        'AI / chatbots',
        'SEO & content',
        'Branding & UI/UX',
        'A bit of everything',
      ],
    },
    {
      key: 'budget',
      q: 'Rough budget?',
      type: 'choice',
      opts: ['Under ₹50k', '₹50k – ₹2L', '₹2L – ₹5L', '₹5L+', 'Not sure yet'],
    },
    {
      key: 'when',
      q: 'When do you want to start?',
      type: 'choice',
      opts: ['Right away', 'This month', 'Next month', 'Just exploring'],
    },
    {
      key: 'email',
      q: 'Your email?',
      type: 'text',
      req: true,
      ph: 'you@company.com',
      input: 'email',
      check: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "that doesn't look like a valid email",
    },
    {
      key: 'phone',
      q: 'Your phone number? (with country code)',
      type: 'text',
      req: true,
      ph: '+91 98765 43210',
      input: 'tel',
      check: (v) => {
        const d = v.replace(/[\s()-]/g, '');
        return /^\+?\d{10,15}$/.test(d) || 'enter a valid phone number, e.g. +91 98765 43210';
      },
    },
    {
      key: 'note',
      q: 'Anything else? (one line)',
      type: 'text',
      req: false,
      ph: 'press enter to skip',
    },
  ];
  /* ======================== */

  const body = document.getElementById('tBody');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = {};
  let step = 0,
    busy = false;
  const esc = (t) =>
    String(t).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
  const down = () =>
    body.scrollTo({ top: body.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  const line = (html = '', cls = '') => {
    const d = document.createElement('div');
    d.className = 'ln ' + cls;
    d.innerHTML = html;
    body.append(d);
    down();
    return d;
  };
  const type = async (html, cls = '', speed = 14) => {
    // types plain text, then swaps in the styled html
    const d = line('', cls);
    const plain = html
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    if (!reduce)
      for (let i = 1; i <= plain.length; i += 2) {
        d.textContent = plain.slice(0, i);
        await sleep(speed);
      }
    d.innerHTML = html;
    down();
    return d;
  };
  const progress = async (label, ms = 700) => {
    const d = line('');
    const n = 22;
    for (let i = 0; i <= n; i++) {
      d.innerHTML = `<span class="dim">${label}</span> <span class="bar">${'█'.repeat(i)}${'░'.repeat(n - i)}</span> <span class="dim">${Math.round((i / n) * 100)}%</span>`;
      await sleep(ms / n);
    }
    d.innerHTML += ' <span class="ok-tick">✓</span>';
  };

  /* ---- boot ---- */
  const boot = async () => {
    busy = true;
    body.innerHTML = '';
    const d = new Date();
    line(`<span class="dim">Last login: ${d.toDateString()} on ttys001</span>`);
    await sleep(250);
    await type(
      '<span class="g">mw@studio</span> <span class="c">~</span> % <span class="terminal-white">./start-project.sh</span>',
      '',
      22,
    );
    await sleep(200);
    line('');
    line('<span class="terminal-white"> ███╗   ███╗██╗    ██╗</span>', 'art');
    line('<span class="terminal-white"> ████╗ ████║██║    ██║</span>', 'art');
    line('<span class="terminal-white"> ██╔████╔██║██║ █╗ ██║</span>', 'art');
    line('<span class="terminal-white"> ██║╚██╔╝██║██║███╗██║</span>', 'art');
    line('<span class="terminal-white"> ██║ ╚═╝ ██║╚███╔███╔╝</span>', 'art');
    line('<span class="terminal-white"> ╚═╝     ╚═╝ ╚══╝╚══╝ </span>', 'art');
    line(
      '<span class="terminal-white">Mighty Warners Technology</span> <span class="dim">· project wizard v2.0</span>',
    );
    line('<span class="dim">websites · marketing · apps · AI</span>');
    line('');
    await progress('Loading services   ', 600);
    await progress('Waking up the team ', 500);
    line('<span class="g">✓</span> Ready. A few quick questions and your brief is done.');
    line(
      '<span class="hint">  tip: type "back" to change the previous answer · </span><span class="r">*</span><span class="hint"> = required</span>',
    );
    line('');
    busy = false;
    ask();
  };

  /* ---- ask the current question ---- */
  let cleanup = null;
  const ask = () => {
    busy = false;
    if (step >= Q.length) return summary();
    const s = Q[step];
    const p = line(
      `<span class="g">?</span> <span class="q">${esc(s.q)}</span>${s.req ? ' <span class="r">*</span>' : ''} <span class="dim">›</span>`,
      'prompt',
    );
    p.dataset.step = step;
    if (s.type === 'text') {
      const inp = document.createElement('input');
      inp.className = 't-in';
      inp.placeholder = s.ph || '';
      inp.setAttribute('aria-label', s.q);
      inp.autocomplete =
        { name: 'name', email: 'email', phone: 'tel', company: 'organization' }[s.key] || 'off';
      if (s.input) {
        inp.type = s.input;
        inp.inputMode = s.input;
      }
      inp.spellcheck = false;
      inp.value = A[s.key] || '';
      p.append(inp);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitText(inp, p, s);
        }
      });
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
      cleanup = () => inp.focus({ preventScroll: true });
    } else {
      let sel = Math.max(0, s.opts.indexOf(A[s.key]));
      const box = line('', 'opts');
      box.setAttribute('role', 'listbox');
      box.tabIndex = 0;
      box.setAttribute('aria-label', s.q);
      const draw = () => {
        box.innerHTML = s.opts
          .map(
            (o, i) =>
              `<div class="opt ${i === sel ? 'on' : ''}" role="option" aria-selected="${i === sel}" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</div>`,
          )
          .join('');
      };
      draw();
      line(
        '<span class="hint">  ↑ ↓ to move · enter to select · or tap an option</span>',
        'opts-hint',
      );
      const pick = (i) => {
        box.removeEventListener('keydown', onKey);
        box.nextElementSibling?.remove();
        box.remove();
        answer(p, s, s.opts[i]);
      };
      const onKey = (e) => {
        if (busy) return;
        if (e.key === 'ArrowDown') {
          sel = (sel + 1) % s.opts.length;
          draw();
          e.preventDefault();
        } else if (e.key === 'ArrowUp') {
          sel = (sel - 1 + s.opts.length) % s.opts.length;
          draw();
          e.preventDefault();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          pick(sel);
        } else if (/^[1-9]$/.test(e.key) && +e.key <= s.opts.length) pick(+e.key - 1);
        else if (e.key === 'Backspace' || e.key === 'Escape') {
          box.removeEventListener('keydown', onKey);
          goBack(p, box);
        }
      };
      box.addEventListener('click', (e) => {
        const o = e.target.closest('.opt');
        if (o) pick(+o.dataset.i);
      });
      box.addEventListener('keydown', onKey);
      box.focus({ preventScroll: true });
      cleanup = () => box.focus({ preventScroll: true });
    }
  };

  const submitText = (inp, p, s) => {
    if (busy) return;
    const v = inp.value.trim();
    if (/^back$/i.test(v)) return goBack(p);
    if (/^(restart|clear)$/i.test(v)) {
      step = 0;
      Object.keys(A).forEach((k) => delete A[k]);
      return boot();
    }
    if (/^help$/i.test(v)) {
      inp.value = '';
      line('<span class="hint">  commands: back · restart · help</span>');
      return;
    }
    if (s.req && !v)
      return flash(
        p,
        `${{ name: 'name', email: 'email', phone: 'phone number' }[s.key] || 'this'} is required`,
      );
    if (v && s.check) {
      const ok = s.check(v);
      if (ok !== true) return flash(p, ok);
    }
    answer(p, s, v);
  };
  const flash = (p, msg) => {
    const e = document.createElement('div');
    e.className = 'ln err';
    e.textContent = '  ✗ ' + msg;
    p.after(e);
    setTimeout(() => e.remove(), 2600);
    down();
  };
  const answer = async (p, s, v) => {
    if (busy) return;
    busy = true;
    A[s.key] = v;
    p.innerHTML = `<span class="g">✔</span> <span class="q">${esc(s.q)}</span> <span class="dim">›</span> <span class="ans">${v ? esc(v) : '<span class="dim">skipped</span>'}</span>`;
    if (s.key === 'name' && v) {
      await sleep(150);
      await type(
        `<span class="dim">  nice to meet you, </span><span class="terminal-white">${esc(v.split(' ')[0])}</span><span class="dim"> 👋</span>`,
        '',
        12,
      );
    }
    step++;
    await sleep(120);
    ask();
  };
  const goBack = (p, extra) => {
    if (step === 0) return;
    p.remove();
    extra?.nextElementSibling?.classList.contains('opts-hint') && extra.nextElementSibling.remove();
    extra?.remove();
    step--;
    const prev = [...body.querySelectorAll(`.prompt[data-step="${step}"]`)].pop();
    if (prev) {
      let n = prev.nextElementSibling;
      while (n) {
        const nx = n.nextElementSibling;
        n.remove();
        n = nx;
      }
      prev.remove();
    }
    ask();
  };

  /* ---- summary + send ---- */
  const msg = () =>
    `Hi Mighty Warners! 👋\n\nName: ${A.name}${A.company ? `\nCompany: ${A.company}` : ''}\nService: ${A.service}\nBudget: ${A.budget}\nStart: ${A.when}\nEmail: ${A.email}\nPhone: ${A.phone}${A.note ? `\nNote: ${A.note}` : ''}`;
  const summary = async () => {
    cleanup = null;
    busy = true;
    line('');
    await progress('Building your brief', 650);
    line('');
    const rows = [
      ['name', A.name],
      ['company', A.company || '—'],
      ['service', A.service],
      ['budget', A.budget],
      ['start', A.when],
      ['email', A.email],
      ['phone', A.phone],
    ].concat(A.note ? [['note', A.note]] : []);
    const narrow = body.clientWidth < 520,
      cap = narrow ? 30 : 52;
    const val = (v) => (v.length > cap - 13 ? v.slice(0, cap - 14) + '…' : v);
    const w = Math.min(cap, Math.max(32, ...rows.map((r) => val(r[1]).length + 13)));
    line(
      `<span class="terminal-box">┌─ <span class="y">project-brief.txt</span> ${'─'.repeat(Math.max(1, w - 20))}┐</span>`,
    );
    rows.forEach(([k, v]) => {
      const t = val(v);
      line(
        `<span class="terminal-box">│ <span class="dim">${k.padEnd(9)}</span> <span class="terminal-white">${esc(t)}</span>${' '.repeat(Math.max(0, w - 11 - t.length))}│</span>`,
      );
    });
    line(`<span class="terminal-box">└${'─'.repeat(w)}┘</span>`);
    line('');
    line(
      '<span class="g">?</span> <span class="q">Send it via</span> <span class="dim">›</span>',
      'prompt',
    );
    const t = encodeURIComponent(msg());
    const acts = line(
      `<a class="act main" id="tWa" href="https://wa.me/${WA_NUMBER}?text=${t}" target="_blank" rel="noopener"><span class="k">[W]</span> WhatsApp</a><a class="act" id="tMail" href="mailto:${MAIL_TO}?subject=${encodeURIComponent('Project brief — ' + A.name)}&body=${t}"><span class="k">[E]</span> Email</a><button class="act" id="tRe" type="button"><span class="k">[R]</span> Restart</button>`,
    );
    const sent = async (via) => {
      await sleep(100);
      await progress(`Opening ${via}  `, 700);
      line(
        `<span class="g">✓ Done.</span> <span class="dim">${via} is open with your brief — just hit send. We reply within one business day.</span>`,
      );
      line('');
      line(
        '<span class="g">mw@studio</span> <span class="c">~</span> % <span class="terminal-caret"></span>',
      );
    };
    acts.querySelector('#tWa').addEventListener('click', () => sent('WhatsApp'));
    acts.querySelector('#tMail').addEventListener('click', () => sent('email'));
    acts.querySelector('#tRe').addEventListener('click', () => {
      step = 0;
      Object.keys(A).forEach((k) => delete A[k]);
      boot();
    });
    const onKey = (e) => {
      if (e.target.closest && e.target.closest('input,textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'w') acts.querySelector('#tWa').click();
      else if (k === 'e') acts.querySelector('#tMail').click();
      else if (k === 'r') {
        acts.removeEventListener('keydown', onKey);
        acts.querySelector('#tRe').click();
      }
    };
    acts.addEventListener('keydown', onKey);
    acts.querySelector('#tWa').focus({ preventScroll: true });
    busy = false;
  };

  /* tapping anywhere in the terminal puts focus back on the active prompt */
  body.addEventListener('click', (e) => {
    if (!e.target.closest('a,button,.opt,input') && cleanup) cleanup();
  });

  /* start when the terminal scrolls into view */
  new IntersectionObserver(
    ([e], o) => {
      if (e.isIntersecting) {
        o.disconnect();
        boot();
      }
    },
    { threshold: 0.35 },
  ).observe(document.getElementById('term'));
})();
