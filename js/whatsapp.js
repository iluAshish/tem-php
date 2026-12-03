// Loaded only by the WhatsApp component.
(() => {
  const $ = (s) => document.querySelector(s);
  if (!$('#waChat')) return;
  // ===== WhatsApp phone demo =====
  const WA_NUMBER = '910000000000'; // <-- your WhatsApp number: country code + number, digits only
  // WhatsApp → Calls → "New call link" → choose Voice / Video → Copy. Paste both links here.
  const WA_VOICE_LINK = ''; // e.g. 'https://call.whatsapp.com/voice/AbCdEf123'
  const WA_VIDEO_LINK = ''; // e.g. 'https://call.whatsapp.com/video/AbCdEf123'
  const chat = $('#waChat'),
    status = $('#waStatus'),
    inp = $('#waMsg'),
    send = $('#waSend');
  const now = () =>
    new Date().toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
    });
  const tick =
    '<svg viewBox="0 0 16 11"><path d="M1 6l3 3 6-7M6 9l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const scroll = () => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
  const add = (node) => {
    chat.append(node);
    scroll();
    return node;
  };
  const el = (cls, html) => {
    const d = document.createElement('div');
    d.className = cls;
    d.innerHTML = html;
    return d;
  };
  const esc = (t) =>
    t.replace(
      /[&<>"']/g,
      (c) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[c],
    );
  const typing = (ms) =>
    new Promise((r) => {
      status.textContent = 'typing…';
      status.classList.add('typing');
      const d = add(el('msg inc', '<div class="dots"><i></i><i></i><i></i></div>'));
      setTimeout(() => {
        d.remove();
        status.textContent = 'online';
        status.classList.remove('typing');
        r();
      }, ms);
    });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const say = (text) => add(el('msg inc', `${text}<span class="t">${now()}</span>`));
  (async () => {
    await wait(1600);
    await typing(1300);
    add(
      el(
        'sticker',
        '<span class="hand">👋</span><span class="hello"><span>H</span><span>e</span><span>l</span><span>l</span><span>o</span><span>!</span></span><i class="page-style-13 spark"></i><i class="page-style-14 spark"></i><i class="page-style-15 spark"></i>',
      ),
    );
    await wait(900);
    await typing(1400);
    say('Hi there! Welcome to <b>Mighty Warners</b> 🚀');
    await wait(700);
    await typing(1500);
    say(
      'Tell us about your project — website, marketing, apps or AI. We usually reply within minutes.',
    );
  })();
  // live clock in the status bar
  const clock = () =>
    ($('#phTime').textContent = new Date().toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false,
    }));
  clock();
  setInterval(clock, 30000);
  // keep the send link pointing at WhatsApp with the typed text
  const link = () =>
    (send.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(inp.value.trim())}`);
  inp.addEventListener('input', link);
  link();
  const sent = () => {
    const text = inp.value.trim();
    const m = add(el('msg out', `${esc(text)}<span class="t">${now()} ${tick}</span>`));
    setTimeout(() => m.querySelector('.t').classList.add('read'), 1200);
    inp.value = '';
    link();
    setTimeout(async () => {
      await typing(1200);
      say("Opening WhatsApp… continue the chat there and we'll reply soon! ✅");
    }, 600);
  };
  send.addEventListener('click', (e) => {
    if (!inp.value.trim()) {
      e.preventDefault();
      send.classList.remove('shake');
      void send.offsetWidth;
      send.classList.add('shake');
      inp.focus();
      return;
    }
    link();
    setTimeout(sent, 50); // let the link open first, then update the chat
  });
  $('#waForm').addEventListener('submit', (e) => {
    e.preventDefault();
    send.click();
  });

  // voice / video call buttons: open your WhatsApp call link (or the chat if no link is set yet)
  const callUI = $('#waCall');
  let callT;
  const callHref = (video) =>
    (video ? WA_VIDEO_LINK : WA_VOICE_LINK) ||
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(video ? 'Hi! I would like to schedule a video call.' : 'Hi! I would like to schedule a voice call.')}`;
  [
    ['#waVoice', false],
    ['#waVideo', true],
  ].forEach(([id, video]) => {
    const a = $(id);
    a.href = callHref(video);
    a.addEventListener('click', () => {
      $('#callType').textContent = video ? 'WhatsApp video call' : 'WhatsApp voice call';
      $('#callState').textContent = 'Connecting…';
      callUI.hidden = false;
      clearTimeout(callT);
      callT = setTimeout(() => {
        $('#callState').textContent = 'Opening WhatsApp…';
        callT = setTimeout(() => (callUI.hidden = true), 2600);
      }, 1600);
    });
  });
  $('#callEnd').addEventListener('click', () => {
    clearTimeout(callT);
    callUI.hidden = true;
  });

  // ===== mobile: open the chat full screen =====
  const scr = document.querySelector('.screen'),
    phone = document.querySelector('.phone');
  const isMob = () => matchMedia('(max-width: 767px)').matches;
  let full = false,
    busy = false,
    holder = null,
    dim = null;
  const lockScroll = (on) => {
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.style.overflow = on ? 'hidden' : '';
    window.__lenis && (on ? window.__lenis.stop() : window.__lenis.start());
  };
  const openFull = () => {
    if (full || busy) return;
    busy = true;
    full = true;
    const r = scr.getBoundingClientRect();
    holder = document.createElement('div');
    holder.className = 'screen-ph';
    scr.after(holder);
    dim = document.createElement('div');
    dim.className = 'full-dim';
    document.body.append(dim);
    document.body.append(scr);
    Object.assign(scr.style, {
      top: r.top + 'px',
      left: r.left + 'px',
      width: r.width + 'px',
      height: r.height + 'px',
    });
    scr.classList.add('full');
    lockScroll(true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        scr.classList.add('on');
        dim.classList.add('on');
      }),
    );
    setTimeout(() => {
      busy = false;
      scroll();
    }, 600);
  };
  const closeFull = () => {
    if (!full || busy) return;
    busy = true;
    const r = holder.getBoundingClientRect();
    Object.assign(scr.style, {
      top: r.top + 'px',
      left: r.left + 'px',
      width: r.width + 'px',
      height: r.height + 'px',
    });
    scr.classList.remove('on');
    dim.classList.remove('on');
    setTimeout(() => {
      scr.classList.remove('full');
      scr.removeAttribute('style');
      holder.replaceWith(scr);
      dim.remove();
      full = false;
      busy = false;
      lockScroll(false);
    }, 580);
  };
  $('#waBack').addEventListener('click', () => (full ? closeFull() : isMob() && openFull()));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && full) closeFull();
  });
  // tap the phone (anywhere except the input / buttons) to open
  phone.addEventListener('click', (e) => {
    if (isMob() && !full && !e.target.closest('input,a,button')) openFull();
  });
  // first time the phone scrolls into view on mobile, open it automatically
  let autoDone = false;
  try {
    autoDone = sessionStorage.getItem('mw-chat-auto') === '1';
  } catch (e) {}
  const pio = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting || autoDone || !isMob()) return;
      autoDone = true;
      try {
        sessionStorage.setItem('mw-chat-auto', '1');
      } catch (er) {}
      pio.disconnect();
      setTimeout(openFull, 450);
    },
    { threshold: 0.6 },
  );
  pio.observe(phone);
  addEventListener('resize', () => {
    if (full && !isMob()) closeFull();
  });
})();
