// index page behavior.
{
  /* ======= EDIT YOUR CONTENT HERE ======= */
  const I = {
    web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
    social:
      '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    ads: '<path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    auto: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    seo: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',
    brand: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>',
  };
  const services = [
    ['web', 'Websites', 'Fast, SEO-ready websites and online stores.'],
    ['social', 'Social media', 'Content, reels and community management.'],
    ['ads', 'Performance ads', 'Meta and Google campaigns that pay back.'],
    ['code', 'Software & apps', 'Web apps, mobile apps and dashboards.'],
    ['auto', 'Automation', 'Leads, CRM and reports on autopilot.'],
    ['ai', 'AI & ML', 'Chatbots, AI agents and predictive models.'],
    ['seo', 'SEO & content', 'Rank higher with content that converts.'],
    ['brand', 'Branding', 'Identity, design systems and UI/UX.'],
  ];
  const cases = [
    [
      'Website · E-commerce',
      'Luxe Interiors store redesign',
      ['+62%', 'conversion'],
      ['1.2s', 'load time'],
    ],
    [
      'Marketing · Instagram',
      'FitFuel growth campaign',
      ['3.4x', 'followers'],
      ['+180%', 'reel reach'],
    ],
    [
      'AI · Healthcare',
      'MediAssist patient chatbot',
      ['70%', 'queries automated'],
      ['24/7', 'availability'],
    ],
    [
      'Automation · Real estate',
      'Propnest lead-to-CRM flow',
      ['20h', 'saved weekly'],
      ['2 min', 'response time'],
    ],
  ];
  const quotes = [
    [
      'Our new website and Instagram strategy doubled our enquiries in three months.',
      'Priya Mehta',
      'Founder, D2C skincare brand',
    ],
    [
      'They automated our entire lead flow. We save hours every single day.',
      'Rahul Verma',
      'Director, real estate firm',
    ],
    [
      'The AI chatbot now answers most customer questions. Smart, fast and reliable.',
      'Sarah Collins',
      'COO, healthcare startup, UK',
    ],
  ];
  const plans = [
    [
      'Starter',
      'For new brands getting online',
      24999,
      [
        '5-page responsive website',
        'Basic SEO setup',
        'Social setup (2 platforms)',
        '12 posts / month',
        'Monthly report',
      ],
      false,
    ],
    [
      'Growth',
      'For brands ready to scale',
      59999,
      [
        'Everything in Starter',
        'Performance ads management',
        '20 posts + 4 reels / month',
        '1 automation workflow',
        'Bi-weekly strategy call',
      ],
      true,
    ],
    [
      'Scale',
      'Custom tech and AI',
      null,
      [
        'Custom web / mobile app',
        'AI chatbot or ML model',
        'Advanced automations',
        'Dedicated account manager',
        'Priority support',
      ],
      false,
    ],
  ];
  const faqs = [
    [
      'How long does a website take?',
      'A business website usually takes 2–4 weeks. E-commerce and custom apps take 4–10 weeks depending on scope. You get a fixed timeline before we start.',
    ],
    [
      'Do you work with clients outside India?',
      'Yes. We work worldwide with overlapping hours for the US, UK, Middle East and Australia, and bill in INR, USD, GBP or EUR.',
    ],
    [
      'Can you build an AI chatbot trained on my business?',
      'Yes — chatbots and AI agents that answer from your documents, website or catalogue, connected to WhatsApp, your site or CRM.',
    ],
    [
      'Is there a long-term contract?',
      'No lock-ins. Monthly plans can be cancelled with 30 days notice. Project work is billed by milestone.',
    ],
  ];
  /* ======= END CONTENT ======= */

  const $ = (s) => document.querySelector(s);
  const icon = (k) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  $('#svcGrid').innerHTML = services
    .map(
      ([k, t, d]) =>
        `<div class="svc"><div class="ico">${icon(k)}</div><h3>${t}</h3><p>${d}</p></div>`,
    )
    .join('');
  $('#cases').innerHTML = cases
    .map(
      ([tag, t, a, b]) =>
        `<div class="col-md-6"><a href="#contact" class="case"><span class="tag">${tag}</span><h3>${t}</h3><div class="res"><div><b>${a[0]}</b><small>${a[1]}</small></div><div><b>${b[0]}</b><small>${b[1]}</small></div></div></a></div>`,
    )
    .join('');

  // testimonial rotator
  let qi = 0,
    qt;
  $('#qDots').innerHTML = quotes
    .map((_, i) => `<button type="button" aria-label="Show testimonial ${i + 1}"></button>`)
    .join('');
  const dots = [...$('#qDots').children];
  const showQ = (i) => {
    qi = (i + quotes.length) % quotes.length;
    $('#qText').classList.add('fade');
    $('#qWho').classList.add('fade');
    setTimeout(() => {
      const [q, n, r] = quotes[qi];
      $('#qText').textContent = '“' + q + '”';
      $('#qWho').innerHTML = `<b>${n}</b> · ${r}`;
      $('#qText').classList.remove('fade');
      $('#qWho').classList.remove('fade');
    }, 350);
    dots.forEach((d, j) => d.classList.toggle('on', j === qi));
    clearTimeout(qt);
    qt = setTimeout(() => showQ(qi + 1), 6000);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => showQ(i)));
  showQ(0);

  // pricing
  let bill = 'm';
  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  const renderPlans = () => {
    $('#plans').innerHTML = plans
      .map(([n, s, p, f, pop]) => {
        const price = p === null ? 'Custom' : inr(bill === 'm' ? p : Math.round(p * 0.85));
        return `<div class="plan ${pop ? 'pop' : ''}"><span class="tag">${s}${pop ? '<em>Popular</em>' : ''}</span><h3>${n}</h3>
      <div class="price">${price}${p !== null ? ' <small>/ month</small>' : ''}</div>
      <small class="page-style-12">${p !== null && bill === 'y' ? 'billed yearly' : '&nbsp;'}</small>
      <ul>${f.map((x) => `<li>${x}</li>`).join('')}</ul>
      <a href="#contact" class="btn ${pop ? 'btn-brand' : 'btn-ghost'} w-100">${p === null ? 'Talk to us' : 'Choose ' + n}</a></div>`;
      })
      .join('');
  };
  document.querySelectorAll('.toggle button').forEach((b) =>
    b.addEventListener('click', () => {
      bill = b.dataset.bill;
      document.querySelectorAll('.toggle button').forEach((x) => x.classList.toggle('on', x === b));
      renderPlans();
    }),
  );
  renderPlans();

  $('#faqAcc').innerHTML = faqs
    .map(
      ([q, a], i) => `
  <div class="accordion-item"><h3 class="accordion-header">
    <button class="accordion-button ${i ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#fq${i}" aria-expanded="${!i}" aria-controls="fq${i}">${q}</button></h3>
    <div id="fq${i}" class="accordion-collapse collapse ${i ? '' : 'show'}" data-bs-parent="#faqAcc"><div class="accordion-body"><p>${a}</p></div></div></div>`,
    )
    .join('');
  $('#latestPosts').innerHTML = POSTS.slice(0, 3).map(postCard).join('');
}
