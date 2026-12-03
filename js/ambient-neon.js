// Occasional clusters of 5?10 neon streaks. Independent of page content and scroll effects.
(() => {
  if (!Element.prototype.animate || document.getElementById('ambient-neon')) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'ambient-neon';
  layer.className = 'ambient-neon';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);

  let timer = null;
  const active = new Map();
  let suspended = false;
  const random = (min, max) => min + Math.random() * (max - min);

  const stop = () => {
    clearTimeout(timer);
    timer = null;
    active.forEach((animation, streak) => {
      animation.cancel();
      streak.remove();
    });
    active.clear();
  };

  const schedule = () => {
    if (reduced.matches || document.hidden || suspended || timer !== null) return;
    const intervals = [5000, 7500, 10000];
    timer = setTimeout(pass, intervals[Math.floor(Math.random() * intervals.length)]);
  };

  const pass = () => {
    timer = null;
    if (reduced.matches || document.hidden || suspended) return;

    const count = Math.floor(random(5, 11));
    for (let i = 0; i < count; i++) createStreak();
    schedule();
  };

  const createStreak = () => {
    const width = innerWidth;
    const height = innerHeight;
    const length = Math.min(random(80, 160), width * 0.3);
    const outside = length + 80;
    const side = Math.floor(Math.random() * 4);
    let start, end;
    if (side < 2) {
      start = [side === 0 ? -outside : width + outside, random(0.1, 0.9) * height];
      end = [side === 0 ? width + outside : -outside, random(0.1, 0.9) * height];
    } else {
      start = [random(0.1, 0.9) * width, side === 2 ? -outside : height + outside];
      end = [random(0.1, 0.9) * width, side === 2 ? height + outside : -outside];
    }
    const angle = Math.atan2(end[1] - start[1], end[0] - start[0]);
    const transform = ([x, y]) => `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad)`;
    const current = document.createElement('span');
    current.className = 'ambient-neon__streak';
    current.style.width = `${length}px`;
    layer.append(current);
    const animation = current.animate(
      [
        { transform: transform(start), opacity: 0 },
        { opacity: 0.26, offset: 0.18 },
        { opacity: 0.26, offset: 0.78 },
        { transform: transform(end), opacity: 0 },
      ],
      { duration: random(2600, 3800), delay: random(0, 600), easing: 'linear', fill: 'both' },
    );
    active.set(current, animation);
    const cleanup = () => {
      current.remove();
      active.delete(current);
    };
    animation.finished.then(cleanup, cleanup);
  };

  const refresh = () => {
    stop();
    schedule();
  };
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  addEventListener('pagehide', () => {
    suspended = true;
    stop();
  });
  addEventListener('pageshow', () => {
    suspended = false;
    refresh();
  });
  schedule();
})();
