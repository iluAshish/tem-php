// blog-post page behavior.
{
  const $ = (s) => document.querySelector(s);
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

  const show = () => {
    const slug = location.hash.slice(1);
    const idx = Math.max(
      0,
      posts.findIndex((p) => p.slug === slug),
    ); // falls back to latest post
    const p = posts[idx];
    document.title = p.title + ' · Mighty Warners';
    $('#crumbCat').textContent = p.cat;
    $('#title').textContent = p.title;
    $('#byline').innerHTML = `<span class="av">${p.author
      .split(' ')
      .map((x) => x[0])
      .join('')
      .slice(0, 2)}</span>
    <span><b class="page-style-23">${p.author}</b><br>${fmtDate(p.date)} · ${p.read} min read · <span class="pill">${p.cat}</span></span>`;
    $('#cover').innerHTML = postCover(p, 'c');
    $('#body').innerHTML = `<p class="page-style-24 lead">${p.excerpt}</p>` + p.body;

    // Table of contents from h2s
    const hs = [...$('#body').querySelectorAll('h2')];
    hs.forEach((h, i) => (h.id = 'sec-' + i));
    $('#toc').innerHTML = hs
      .map((h) => `<a href="#${p.slug}" data-to="${h.id}">${h.textContent}</a>`)
      .join('');
    $('#tocBox').hidden = !hs.length;

    // Share links
    const url = encodeURIComponent(location.href),
      t = encodeURIComponent(p.title);
    $('#shLi').href = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    $('#shX').href = `https://twitter.com/intent/tweet?url=${url}&text=${t}`;
    $('#shWa').href = `https://wa.me/?text=${t}%20${url}`;

    // Prev / next
    const prev = posts[idx + 1],
      next = posts[idx - 1];
    $('#pn').innerHTML =
      (prev
        ? `<a href="#${prev.slug}"><small>← Previous</small>${prev.title}</a>`
        : '<span></span>') +
      (next ? `<a class="next" href="#${next.slug}"><small>Next →</small>${next.title}</a>` : '');

    // Related: same category first, then latest
    const rel = posts
      .filter((x) => x !== p)
      .sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat))
      .slice(0, 3);
    $('#related').innerHTML = rel.map(postCard).join('');
    scrollTo(0, 0);
  };
  addEventListener('hashchange', show);
  show();

  $('#toc').addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.dataset.to).scrollIntoView({ behavior: 'smooth' });
  });
  $('#copy').addEventListener('click', async (e) => {
    try {
      await navigator.clipboard.writeText(location.href);
      e.target.textContent = 'Copied!';
    } catch {
      e.target.textContent = 'Copy failed';
    }
    setTimeout(() => (e.target.textContent = 'Copy link'), 1600);
  });

  const prog = $('#prog');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
