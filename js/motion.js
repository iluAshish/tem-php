/* =========================================================
   Motion & effects — Mighty Warners
   smooth scroll · intro loader · cursor · magnetic buttons
   hero tilt · marquee · card tilt · count-up · footer fill
   ========================================================= */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];

  /* ---- intro loader (once per visit) ---- */
  let seen = false;
  try {
    seen = sessionStorage.getItem('mw-intro') === '1';
    sessionStorage.setItem('mw-intro', '1');
  } catch (e) {}
  if (!reduce && !seen && $('.hero')) {
    const l = document.createElement('div');
    l.className = 'loader';
    l.innerHTML = '<img src="img/mark.png" alt=""><div class="bar"><i></i></div>';
    document.body.prepend(l);
    setTimeout(() => {
      l.classList.add('out');
      setTimeout(() => l.remove(), 1100);
    }, 1150);
    // hold hero animations until the curtain lifts
    $$('.hero .in, .hero .line>span, .hero-art img').forEach(
      (el) =>
        (el.style.animationDelay = `calc(${getComputedStyle(el).animationDelay.split(',')[0]} + 1.3s)`),
    );
  }

  /* ---- film grain ---- */
  const g = document.createElement('div');
  g.className = 'grain';
  g.setAttribute('aria-hidden', 'true');
  document.body.append(g);

  /* ---- smooth scroll (Lenis) ---- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    document.documentElement.style.scrollBehavior = 'auto';
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: -80 } });
    window.__lenis = lenis;
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  /* ---- custom cursor ---- */
  if (fine && !reduce) {
    document.body.classList.add('has-cur');
    const dot = document.createElement('div');
    dot.className = 'cur';
    const ring = document.createElement('div');
    ring.className = 'cur-ring';
    document.body.append(dot, ring);
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y;
    addEventListener(
      'pointermove',
      (e) => {
        x = e.clientX;
        y = e.clientY;
        dot.style.transform = `translate(${x}px,${y}px)`;
      },
      { passive: true },
    );
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener('pointerover', (e) => {
      const t = e.target;
      ring.classList.toggle('big', !!t.closest('a,button,.svc,.case,.plan,.post-card,label'));
      ring.classList.toggle('text', !!t.closest('input,textarea'));
    });
    document.addEventListener('pointerleave', () => {
      dot.style.opacity = ring.style.opacity = 0;
    });
    document.addEventListener('pointerenter', () => {
      dot.style.opacity = ring.style.opacity = 1;
    });
  }

  /* ---- magnetic buttons ---- */
  if (fine && !reduce) {
    $$('.btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener('pointerleave', () => {
        b.style.transform = '';
      });
    });
  }

  /* ---- hero: tilt + spotlight + parallax ---- */
  const hero = $('.hero'),
    tilt = $('.tilt');
  if (hero && tilt && fine && !reduce) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(),
        px = (e.clientX - r.left) / r.width - 0.5,
        py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty('--ry', (px * 18).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', (-py * 14).toFixed(2) + 'deg');
      hero.style.setProperty('--hx', (px + 0.5) * 100 + '%');
      hero.style.setProperty('--hy', (py + 0.5) * 100 + '%');
    });
    hero.addEventListener('pointerleave', () => {
      tilt.style.setProperty('--rx', '0deg');
      tilt.style.setProperty('--ry', '0deg');
    });
  }

  /* ---- marquee that speeds up and skews with scroll ---- */
  const track = $('.mq .track');
  if (track) {
    const words = [
      'Websites',
      'Social media',
      'Performance ads',
      'Software',
      'Automation',
      'AI & ML',
      'SEO',
      'Branding',
    ];
    track.innerHTML = [...words, ...words].map((w) => `<span>${w}</span>`).join('');
    if (!reduce) {
      let pos = 0,
        vel = 0,
        last = scrollY;
      const step = () => {
        const d = scrollY - last;
        last = scrollY;
        vel += (d - vel) * 0.1;
        pos -= 0.6 + Math.abs(vel) * 0.25;
        const half = track.scrollWidth / 2;
        if (-pos >= half) pos += half;
        track.style.transform = `translateX(${pos}px) skewX(${Math.max(-10, Math.min(10, -vel * 0.4))}deg)`;
        requestAnimationFrame(step);
      };
      step();
    }
  }

  /* ---- 3D tilt on cards ---- */
  if (fine && !reduce) {
    const sel = '.case,.plan,.post-card';
    const tag = () => $$(sel).forEach((c) => c.classList.add('tcard'));
    tag();
    new MutationObserver(tag).observe(document.body, { childList: true, subtree: true });
    document.addEventListener(
      'pointermove',
      (e) => {
        const c = e.target.closest(sel);
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty(
          '--ry',
          (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + 'deg',
        );
        c.style.setProperty(
          '--rx',
          (-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(2) + 'deg',
        );
      },
      { passive: true },
    );
    document.addEventListener('pointerout', (e) => {
      const c = e.target.closest?.(sel);
      if (c && !c.contains(e.relatedTarget)) {
        c.style.setProperty('--rx', '0deg');
        c.style.setProperty('--ry', '0deg');
      }
    });
  }

  /* ---- count-up for numbers like 150+, +62%, 1.2s, 3.4x ---- */
  const countUp = (el) => {
    const raw = el.textContent,
      m = raw.match(/-?\d+(\.\d+)?/);
    if (!m) return;
    const end = parseFloat(m[0]),
      dec = (m[1] || '').length - (m[1] ? 1 : 0),
      pre = raw.slice(0, m.index),
      post = raw.slice(m.index + m[0].length);
    if (reduce) return;
    let t0;
    const run = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1600, 1),
        v = end * (1 - Math.pow(1 - p, 4));
      el.textContent = pre + v.toFixed(dec) + post;
      if (p < 1) requestAnimationFrame(run);
    };
    el.textContent = pre + (0).toFixed(dec) + post;
    requestAnimationFrame(run);
  };
  const cio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          countUp(e.target);
          cio.unobserve(e.target);
        }
      }),
    { threshold: 0.6 },
  );
  $$('.hero-meta b, .case .res b')
    .filter((b) => !/\//.test(b.textContent))
    .forEach((b) => cio.observe(b));

  /* ---- neon borders on cards ---- */
  const neonize = () => {
    document
      .querySelectorAll('.case,.plan,.post-card,.phone,.card-x,.svc,.accordion-item')
      .forEach((c, i) => {
        if (c.querySelector(':scope>.nline')) return;
        c.classList.add('neon');
        if (c.matches('.svc,.accordion-item')) c.classList.add('hover-only');
        c.style.setProperty('--nd', (-(i * 1.37) % 7).toFixed(2) + 's');
        const a = document.createElement('span');
        a.className = 'nline';
        a.setAttribute('aria-hidden', 'true');
        const b = document.createElement('span');
        b.className = 'nglow';
        b.setAttribute('aria-hidden', 'true');
        b.innerHTML = '<i></i>';
        c.append(b, a);
      });
  };
  neonize();
  new MutationObserver(() => neonize()).observe(document.body, { childList: true, subtree: true });

  /* ---- footer wordmark: rise in, fill on scroll, neon wave, mouse lift ---- */
  const big = $('.bigword');
  if (big) {
    const text = big.textContent.trim();
    big.setAttribute('aria-label', text);
    big.innerHTML = [...text]
      .map((ch, i) =>
        ch === ' '
          ? '<span class="sp"></span>'
          : `<span class="bl" style="--i:${i}" aria-hidden="true">${ch}</span>`,
      )
      .join('');
    const letters = [...big.querySelectorAll('.bl')];
    if (reduce) {
      letters.forEach((l) => l.classList.add('on'));
    } else {
      // rise in once visible, then start the neon wave
      new IntersectionObserver(
        ([e], o) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          big.classList.add('intro', 'in');
          setTimeout(
            () => {
              big.classList.remove('intro');
              big.classList.add('wave');
            },
            1100 + letters.length * 55,
          );
        },
        { threshold: 0.3 },
      ).observe(big);
      // fill letter by letter as you scroll
      const fill = () => {
        const r = big.getBoundingClientRect();
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        const p = atEnd ? 1 : Math.min(Math.max((innerHeight - r.top) / (r.height + 60), 0), 1);
        const n = Math.round(p * letters.length);
        letters.forEach((l, i) => l.classList.toggle('on', i < n));
      };
      addEventListener('scroll', fill, { passive: true });
      fill();
      // letters near the mouse lift and glow
      if (fine) {
        big.addEventListener('pointermove', (e) =>
          letters.forEach((l) => {
            const r = l.getBoundingClientRect(),
              d = Math.abs(e.clientX - (r.left + r.width / 2)),
              k = Math.max(0, 1 - d / 180);
            l.style.setProperty('--lift', (-k * 22).toFixed(1) + 'px');
            l.style.setProperty('--sc', (1 + k * 0.06).toFixed(3));
            l.classList.toggle('hot', k > 0.55);
          }),
        );
        big.addEventListener('pointerleave', () =>
          letters.forEach((l) => {
            l.style.setProperty('--lift', '0px');
            l.style.setProperty('--sc', '1');
            l.classList.remove('hot');
          }),
        );
      }
    }
  }
}
