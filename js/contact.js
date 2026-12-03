// Loaded only by the contact form component.
(() => {
  const $ = (s) => document.querySelector(s);
  if (!$('#leadForm')) return;
  // contact form (demo) — connect to your backend / Formspree here
  $('#chips').innerHTML = [
    'Website',
    'Social media',
    'Ads',
    'Software',
    'Automation',
    'AI / ML',
    'SEO',
    'Branding',
  ]
    .map(
      (c, i) => `<input type="checkbox" id="ch${i}" value="${c}"><label for="ch${i}">${c}</label>`,
    )
    .join('');
  const form = $('#leadForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;
    form.style.display = 'none';
    $('#done').style.display = 'block';
  });
  $('#again').addEventListener('click', () => {
    form.style.display = '';
    $('#done').style.display = 'none';
  });
})();
