<?php
$pageKey = 'privacy-policy';
$pageTitle = 'Privacy Policy | Mighty Warners';
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-privacy-policy">
    <?php component('header'); ?>
    <header class="page-head">
      <div class="container">
        <span class="kicker">Your information</span>
        <h1>Privacy <span class="hl">Policy</span></h1>
        <p class="lead mt-3">How information is handled on this website.</p>
      </div>
    </header>
    <main>
      <section class="band">
        <div class="container info-content prose">
          <p class="sample">
            Draft privacy notice for the current demo website. Review and update this page when live
            forms, analytics or other integrations are enabled.
          </p>
          <h2>Contact and newsletter forms</h2>
          <p>
            The enquiry and newsletter forms currently run as browser demonstrations. They are not
            connected to an email, newsletter or CRM service, and submitting them does not send an
            enquiry or subscribe you to a mailing list.
          </p>
          <h2>Contacting us directly</h2>
          <p>
            If you choose to contact us through email or WhatsApp, your message is handled by the
            services you use to send it. Avoid sharing sensitive personal information in an initial
            enquiry.
          </p>
          <h2>Browser storage</h2>
          <p>
            The website uses session storage to remember whether the introductory animation and
            mobile chat introduction have been shown during a visit. This helps avoid repeating
            those effects.
          </p>
          <h2>External resources and links</h2>
          <p>
            This website loads fonts from Google Fonts. Opening WhatsApp, social or other external
            links connects you to those providers, which apply their own privacy notices.
          </p>
          <h2>When this website goes live</h2>
          <p>
            The site owner must update this notice to describe actual data collection, hosting logs,
            service providers, purposes, retention periods, cookies, security measures and how
            privacy requests are handled. Any analytics or live form integration should be reflected
            here.
          </p>
          <h2>Questions about your information</h2>
          <p>
            Please use our <a href="contact.php">contact page</a> to ask about information you have
            shared directly with our team.
          </p>
        </div>
      </section>
    </main>
    <?php component('footer'); ?> <?php require __DIR__ . '/includes/scripts.php'; ?>
  </body>
</html>
