<?php
// Variant 02: sentence-style project brief. Include once per page.
component_style('css/cta-blanks.css');
component_script('js/cta-blanks.js');
?>
<section
  class="band cta-blanks"
  id="contact-blanks"
  data-wa-number="<?= e($options['whatsapp'] ?? '910000000000') ?>"
  data-email="<?= e($options['email'] ?? 'hello@mightywarners.com') ?>"
>
  <div class="container">
    <div class="sec-head">
      <div
        ><span class="kicker"><i></i>Contact</span
        ><h2>Let's build something <span class="hl">great.</span></h2></div
      >
      <p>Just fill in the blanks — it takes 20 seconds. Name, email and phone are required.</p>
    </div>

    <form class="ml-form" id="mlForm" novalidate>
      <p class="ml" id="ml"
        >Hi Mighty Warners, my name is
        <input
          class="ml-in"
          id="mlName"
          required
          placeholder="your name"
          autocomplete="name"
          aria-label="Your name"
        />
        and I work at
        <input
          class="ml-in"
          id="mlCo"
          placeholder="company / brand"
          autocomplete="organization"
          aria-label="Company or brand"
        />. I'm looking for help with
        <select class="ml-sel" id="mlSvc" aria-label="Service"
          ><option>a new website</option
          ><option>social media</option
          ><option>performance ads</option
          ><option>a custom app</option
          ><option>automation</option
          ><option>AI / chatbots</option
          ><option>SEO</option
          ><option>branding</option
          ><option>UI/UX design</option
          ><option>website redesign</option
          ><option>landing pages</option
          ><option>e-commerce development</option
          ><option>website maintenance</option
          ><option>CRM integration</option
          ><option>email marketing</option
          ><option>content writing</option
          ><option>video editing &amp; motion graphics</option
          ><option>a bit of everything</option
          ><option value="other">Other</option></select
        >
        <input
          class="ml-in ml-other-service"
          id="mlSvcOther"
          placeholder="describe your service"
          aria-label="Other service"
          maxlength="200"
          hidden
          disabled
        />
        with a budget of around
        <select class="ml-sel" id="mlBudget" aria-label="Budget"
          ><option>Less than ₹50k</option
          ><option>₹50k</option
          ><option>₹50k – ₹2L</option
          ><option>₹2L – ₹5L</option
          ><option>₹5L+</option
          ><option>— not sure yet</option></select
        >, and I'd like to start
        <select class="ml-sel" id="mlWhen" aria-label="Timeline"
          ><option>right away</option
          ><option>this month</option
          ><option>next month</option
          ><option>in a few months</option></select
        >. You can email me at
        <input
          class="ml-in"
          id="mlEmail"
          type="email"
          inputmode="email"
          required
          placeholder="you@company.com"
          autocomplete="email"
          aria-label="Email"
        />
        or call me on
        <input
          class="ml-in"
          id="mlPhone"
          type="tel"
          inputmode="tel"
          required
          placeholder="+91 98765 43210"
          autocomplete="tel"
          aria-label="Phone number"
        />.
      </p>
      <p class="ml ml-note"
        >P.S.
        <input
          class="ml-in"
          id="mlMore"
          placeholder="anything else we should know? (optional)"
          aria-label="Anything else"
      /></p>

      <div class="ml-bar" aria-hidden="true"
        ><div class="track"><div class="fill" id="mlFill"></div></div
        ><span id="mlCount">0 of 3 required blanks filled</span></div
      >
      <div class="ml-actions">
        <a class="btn btn-brand btn-lg wa" id="mlWa" href="#" target="_blank" rel="noopener"
          ><svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"
            /></svg
          >Send on WhatsApp</a
        >
        <a class="btn btn-ghost btn-lg" id="mlMail" href="#">Send by email</a>
        <small>Your message opens ready to send — nothing is stored on this site.</small>
      </div>
    </form>

    <div class="reach">
      <a href="mailto:hello@mightywarners.com"><b>Email</b>hello@mightywarners.com</a>
      <div><b>Phone / WhatsApp</b><span class="ml-phone">+91 00000 00000</span></div>
      <div><b>Studio</b>India · Serving clients worldwide</div>
    </div>
    <p class="sample mt-2">Placeholder contact details — update before going live.</p>
  </div>
  <div class="ml-toast" id="mlToast" role="status"></div>
</section>
