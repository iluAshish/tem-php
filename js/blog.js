// blog page behavior.
{
  const $ = (s) => document.querySelector(s);
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const [top] = posts;
  $('#featured').innerHTML = `
  <a class="feat" href="blog-details.php#${top.slug}">
    ${postCover(top, 'f')}
    <div class="body">
      <div class="meta"><span class="pill">Featured · ${top.cat}</span><span>${fmtDate(top.date)} · ${top.read} min read</span></div>
      <h2>${top.title}</h2>
      <p>${top.excerpt}</p>
      <span class="btn btn-brand align-self-start mt-2">Read article</span>
    </div>
  </a>`;

  const cats = ['All', ...new Set(posts.map((p) => p.cat))];
  let cat = 'All';
  const render = () => {
    const q = $('#q').value.trim().toLowerCase();
    $('#cats').innerHTML = cats
      .map(
        (c) =>
          `<button type="button" role="tab" aria-selected="${c === cat}" class="${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`,
      )
      .join('');
    const list = posts.filter(
      (p) =>
        (cat === 'All' || p.cat === cat) &&
        (!q || (p.title + ' ' + p.excerpt + ' ' + p.cat).toLowerCase().includes(q)),
    );
    $('#grid').innerHTML = list.map(postCard).join('');
    $('#empty').hidden = list.length > 0;
  };
  $('#cats').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      cat = b.dataset.c;
      render();
    }
  });
  $('#q').addEventListener('input', render);
  $('#reset').addEventListener('click', () => {
    cat = 'All';
    $('#q').value = '';
    render();
  });
  render();

  $('#sub').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#subMsg').textContent =
      'Demo only — connect this form to Mailchimp, Brevo or your email tool.';
  });
}
