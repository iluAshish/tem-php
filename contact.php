<?php
$pageKey = 'contact';
$pageTitle = 'Contact us | Mighty Warners';
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-contact">
    <?php component('header'); ?>
    <header class="page-head">
      <div class="container">
        <span class="kicker">Let’s talk</span>
        <h1>Your next idea <span class="hl">starts here.</span></h1>
        <p class="lead mt-3">
          Tell us what you want to build, improve or simplify. We will help you work out the next
          step.
        </p>
      </div>
    </header>
    <main>
      <?php component('cta-terminal'); ?>
      <section class="band contact-chat">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-6">
              <span class="kicker">Prefer a conversation?</span>
              <h2>Start with a quick hello.</h2>
              <p class="lead"> Use our WhatsApp chat to tell us about your project. </p>
              <p class="sample">
                The WhatsApp number and contact details are placeholders until configured.
              </p>
            </div>
            <div class="col-lg-6"><?php component('whatsapp'); ?></div>
          </div>
        </div>
      </section>
    </main>
    <?php component('footer'); ?> <?php require __DIR__ . '/includes/scripts.php'; ?>
  </body>
</html>
