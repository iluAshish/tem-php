/* Light & scroll effects — shared by all pages */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  root.classList.toggle('anim', !reduce);
  const lampSel =
    '.gcard,.card-x,.plan,.case,.post-card,.svc,.step,.stat,.accordion-item,.quote-wrap,.feat';
  const spotSel = '.gcard,.card-x,.plan,.case,.post-card,.svc';
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('lit');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.05, rootMargin: '0px 0px 24px 0px' },
  );
  const prep = (scope) => {
    scope.querySelectorAll(lampSel).forEach((el) => {
      if (!el.classList.contains('lx')) {
        el.classList.add('lx');
        io.observe(el);
      }
    });
    scope.querySelectorAll(spotSel).forEach((el) => el.classList.add('spot'));
  };
  // split section headings into words
  document.querySelectorAll('h2').forEach((h) => {
    let i = 0;
    const walk = (n) =>
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) {
              f.append(t);
              return;
            }
            const s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', i++);
            s.textContent = t;
            f.append(s);
          });
          c.replaceWith(f);
        } else if (c.nodeType === 1 && c.classList.contains('hl')) {
          c.classList.add('w');
          c.style.setProperty('--i', i++);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    walk(h);
  });
  document.querySelectorAll('h2,.sub,.kicker,.center-head p,.slide-copy,.lead').forEach((el) => {
    el.classList.add('rv');
    io.observe(el);
  });
  prep(document);
  // stagger cards inside the same group
  document
    .querySelectorAll('.row,.cases,.accordion,.svc-grid,.steps,.stats,.plans')
    .forEach((g) => {
      [...g.querySelectorAll('.lx')].forEach(
        (el, i) => (el.style.animationDelay = (i % 8) * 0.09 + 's'),
      );
    });
  // anything rendered later (filters, pricing toggle, next article)
  new MutationObserver((ms) =>
    ms.forEach((m) =>
      m.addedNodes.forEach((n) => {
        if (n.nodeType === 1) {
          [n, ...n.querySelectorAll('*')].forEach((el) => {
            if (el.matches(lampSel)) el.classList.add('lx', 'lit');
            if (el.matches(spotSel)) el.classList.add('spot');
          });
        }
      }),
    ),
  ).observe(document.body, { childList: true, subtree: true });

  // progress bar
  const bar = document.createElement('div');
  bar.className = 'sbar';
  document.body.prepend(bar);
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  // card spotlight
  if (matchMedia('(hover:hover)').matches) {
    addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest('.spot');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', e.clientX - r.left + 'px');
          card.style.setProperty('--my', e.clientY - r.top + 'px');
        }
      },
      { passive: true },
    );
  }
  // navbar background after scrolling
  const nav = document.getElementById('nav');
  if (nav) {
    const ns = () => nav.classList.toggle('scrolled', scrollY > 10);
    addEventListener('scroll', ns, { passive: true });
    ns();
  }
}
