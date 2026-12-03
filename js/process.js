/* =========================================================
   "Simple steps. Zero chaos." — hand-drawn process section
   Scroll-driven: the sketch draws as you scroll down and
   rewinds when you scroll up. No libraries needed.
   ========================================================= */
(() => {
  if (!document.querySelector('#process #steps')) return;
  /* ---- EDIT YOUR STEPS HERE ----
   [label, title, description, handwritten note, icon paths (40×40 grid)] */
  const steps = [
    [
      'Week 1',
      'Discover',
      'We learn your business, audience and goals.',
      'we listen first',
      '<path d="M27 19a8 8 0 1 1-16 0a8 8 0 1 1 16 0z"/><path d="M25 25l8 8.5"/><path d="M15.5 16.5c1-1.6 2.6-2.4 4.2-2.3"/>',
    ],
    [
      'Week 1–2',
      'Plan',
      'Roadmap, scope and designs, agreed upfront.',
      'no surprises',
      '<path d="M9 30l1.6-6.2L25 9.4l4.6 4.6-14.4 14.4z"/><path d="M22.4 12l4.6 4.6"/><path d="M8 34h22"/>',
    ],
    [
      'Week 2–6',
      'Build',
      'Design, code and campaigns in weekly sprints.',
      'weekly demos',
      '<path d="M14 12l-7 8 7 8"/><path d="M26 12l7 8-7 8"/><path d="M22.5 9l-5 22"/>',
    ],
    [
      'Ongoing',
      'Grow',
      'Launch, measure, optimise. Monthly reports.',
      'results!',
      '<path d="M6 33h28"/><path d="M8 27l7-7 5 5 11-11"/><path d="M25 13.5h6.5V20"/>',
    ],
  ];

  const roughCircle = (cx, cy, r, seed) => {
    let rnd = seed;
    const R = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
    const pts = [],
      turns = 1.12,
      n = 26,
      start = -1.9 + R() * 0.4;
    for (let i = 0; i <= n; i++) {
      const t = start + (i / n) * Math.PI * 2 * turns,
        k = r * (1 + (R() - 0.5) * 0.07 + (i / n) * 0.05);
      pts.push([cx + Math.cos(t) * k, cy + Math.sin(t) * k * 0.96]);
    }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2,
        my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    return d;
  };
  document.getElementById('steps').insertAdjacentHTML(
    'beforeend',
    steps
      .map(
        ([w, t, d, note, icon], i) => `
  <div class="sk-step" data-i="${i}">
    <div class="sk-badge">
      <svg viewBox="0 0 120 120" filter="url(#rough)"><path class="draw ring" stroke-width="2" d="${roughCircle(60, 60, 50, i * 7 + 3)}"/>
        <g transform="translate(33 33) scale(1.35)" stroke-width="1.8">${icon.replace(/<path /g, '<path class="draw ic" ')}</g></svg>
      <span class="num fade">0${i + 1}</span>
    </div>
    <small class="fade">${w}</small><h3 class="fade">${t}</h3><p class="fade">${d}</p>
    <span class="sk-note note-in">${note}<svg viewBox="0 0 100 12" preserveAspectRatio="none"><path class="draw ul" stroke-width="1.6" d="M2 7 C 20 3, 35 10, 52 6 S 85 3, 98 7"/></svg></span>
  </div>`,
      )
      .join(''),
  );

  // curly connecting arrows between the circles (re-drawn on resize)
  const skWrap = document.getElementById('steps'),
    skLinks = document.getElementById('skLinks');
  const drawLinks = () => {
    const box = skWrap.getBoundingClientRect(),
      badges = [...skWrap.querySelectorAll('.sk-badge')].map((b) => b.getBoundingClientRect());
    const vertical = matchMedia('(max-width: 767px)').matches;
    skLinks.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    skLinks.innerHTML = badges
      .slice(0, -1)
      .map((a, i) => {
        const b = badges[i + 1];
        let d, hx, hy, ang;
        if (!vertical) {
          const x1 = a.right - box.left + 8,
            y1 = a.top - box.top + a.height * 0.45,
            x2 = b.left - box.left - 10,
            y2 = b.top - box.top + b.height * 0.5,
            mx = (x1 + x2) / 2;
          d = `M${x1} ${y1} C ${x1 + 30} ${y1 - 34}, ${mx - 10} ${y1 - 40}, ${mx} ${y1 - 8} S ${mx - 22} ${y1 + 26}, ${mx + 4} ${y1 + 22} S ${x2 - 26} ${y2 + 4}, ${x2} ${y2}`;
          hx = x2;
          hy = y2;
          ang = 10;
        } else {
          const x1 = a.left - box.left + a.width * 0.5,
            y1 = a.bottom - box.top + 6,
            y2 = b.top - box.top - 8,
            my = (y1 + y2) / 2;
          d = `M${x1} ${y1} C ${x1 + 26} ${y1 + 14}, ${x1 + 22} ${my - 6}, ${x1} ${my} S ${x1 - 20} ${y2 - 16}, ${x1} ${y2}`;
          hx = x1;
          hy = y2;
          ang = 90;
        }
        const r = (ang * Math.PI) / 180,
          l = 10;
        const h1 = [hx - l * Math.cos(r - 0.5), hy - l * Math.sin(r - 0.5)],
          h2 = [hx - l * Math.cos(r + 0.5), hy - l * Math.sin(r + 0.5)];
        return `<g filter="url(#rough)" stroke="#8c8c8c"><path class="draw link" data-i="${i}" stroke-width="1.6" stroke-dasharray="0" d="${d}"/><path class="draw head" data-i="${i}" stroke-width="1.6" d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)} L${hx} ${hy} L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}"/></g>`;
      })
      .join('');
    prepDraw(skLinks);
  };
  // set every stroke up to be "drawn"
  function prepDraw(scope) {
    scope.querySelectorAll('.draw').forEach((p) => {
      const L = Math.ceil(p.getTotalLength()) + 2;
      p.style.strokeDasharray = L;
      p.style.strokeDashoffset = L;
      p.dataset.len = L;
    });
  }
  prepDraw(skWrap);
  drawLinks();

  // ---- scroll-driven sketch: drawing follows the scroll, and rewinds when scrolling up ----
  const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
  const seg = (p, a, b) => clamp01((p - a) / (b - a)); // progress of p inside [a,b]
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const setDraw = (p, f) => {
    p.style.strokeDashoffset = (p.dataset.len * (1 - f)).toFixed(1);
  };
  let pen = null;
  const skStep = () => {
    const r = skWrap.getBoundingClientRect(),
      vh = innerHeight;
    const mob = matchMedia('(max-width: 767px)').matches;
    // starts when the steps enter the lower part of the screen, finishes before they leave
    const start = vh * (mob ? 0.9 : 0.85),
      end = mob ? vh * 0.55 - r.height : vh * 0.35 - r.height * 0.4;
    const P = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1
      : clamp01((start - r.top) / (start - end));
    const stepEls = [...skWrap.querySelectorAll('.sk-step')],
      n = stepEls.length;
    let penAt = null;
    stepEls.forEach((st, i) => {
      const p = clamp01(P * n - i); // 0→1 while this step is "being drawn"
      st.querySelectorAll('.ring').forEach((x) => setDraw(x, ease(seg(p, 0, 0.45))));
      st.querySelectorAll('.ic').forEach((x, k) =>
        setDraw(x, ease(seg(p, 0.25 + k * 0.08, 0.6 + k * 0.08))),
      );
      st.querySelectorAll('.fade').forEach((el, k) => {
        const f = seg(p, 0.2 + k * 0.06, 0.55 + k * 0.06);
        el.style.opacity = f;
        el.style.transform = `translateY(${(1 - f) * 14}px)`;
      });
      const note = st.querySelector('.note-in');
      note.style.opacity = seg(p, 0.5, 0.7);
      st.querySelectorAll('.ul').forEach((x) => setDraw(x, seg(p, 0.58, 0.82)));
      st.querySelector('.sk-badge').style.transform =
        `scale(${(0.9 + 0.1 * ease(seg(p, 0, 0.5))).toFixed(3)})`;
      const link = skLinks.querySelector(`.link[data-i="${i}"]`),
        head = skLinks.querySelector(`.head[data-i="${i}"]`);
      if (link) {
        const lf = ease(seg(p, 0.7, 1));
        setDraw(link, lf);
        if (head) setDraw(head, seg(p, 0.94, 1));
        if (lf > 0 && lf < 1) penAt = link.getPointAtLength(link.getTotalLength() * lf);
      }
    });
    if (!pen) {
      pen = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pen.setAttribute('r', '3.5');
      pen.setAttribute('class', 'pen');
      skLinks.append(pen);
    }
    if (!pen.isConnected) skLinks.append(pen);
    pen.style.opacity = penAt ? 1 : 0;
    if (penAt) {
      pen.setAttribute('cx', penAt.x);
      pen.setAttribute('cy', penAt.y);
    }
  };
  let skTick = false;
  addEventListener(
    'scroll',
    () => {
      if (!skTick) {
        skTick = true;
        requestAnimationFrame(() => {
          skTick = false;
          skStep();
        });
      }
    },
    { passive: true },
  );
  skStep();
  let rT;
  addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      drawLinks();
      skStep();
    }, 150);
  });
  document.fonts &&
    document.fonts.ready.then(() => {
      drawLinks();
      skStep();
    });
})();
