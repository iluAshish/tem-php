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
  const phone = $('#fPhone');
  const validatePhone = () => {
    const valid = /^\+?\d{10,15}$/.test(phone.value.trim().replace(/[\s()-]/g, ''));
    phone.setCustomValidity(valid ? '' : 'Enter a valid phone number (10–15 digits).');
  };
  phone.addEventListener('input', validatePhone);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    validatePhone();
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      form.querySelector(':invalid').focus();
      return;
    }
    form.style.display = 'none';
    $('#done').style.display = 'block';
  });
  $('#again').addEventListener('click', () => {
    form.style.display = '';
    $('#done').style.display = 'none';
  });
})();
