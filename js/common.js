// Shared footer and mobile navigation behavior. Load after Bootstrap and the footer.
(() => {
  const $ = (selector) => document.querySelector(selector);
  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();
  $('#news')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = e.target.querySelector('input');
    $('#newsMsg').textContent = inp.checkValidity()
      ? 'Demo only — connect this to your email tool.'
      : 'Please enter a valid email.';
  });
  document.querySelectorAll('#menu a').forEach((link) => {
    link.addEventListener('click', () => {
      const menu = bootstrap.Collapse.getInstance($('#menu'));
      if (menu) menu.hide();
    });
  });
})();
