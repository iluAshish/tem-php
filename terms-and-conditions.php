<?php
$pageKey = 'terms-and-conditions';
$pageTitle = 'Terms & Conditions | Mighty Warners';
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-terms-and-conditions">
    <?php component('header'); ?>
    <header class="page-head">
      <div class="container">
        <span class="kicker">Website information</span>
        <h1>Terms &amp; <span class="hl">Conditions</span></h1>
        <p class="lead mt-3"> Please read these terms before using this website. </p>
      </div>
    </header>
    <main>
      <section class="band">
        <div class="container info-content prose">
          <p class="sample">
            Draft website terms. The business owner must review and complete these terms before
            publication.
          </p>
          <h2>About this website</h2>
          <p>
            This website introduces Mighty Warners Technology and its services. Examples, sample
            figures and indicative pricing are for discussion and do not form a project agreement.
          </p>
          <h2>Project agreements</h2>
          <p>
            Services, deliverables, timelines, fees, payment schedules, revisions and support should
            be confirmed in a separate written agreement before work begins. That agreement should
            also explain cancellation and refund arrangements.
          </p>
          <h2>Content and ownership</h2>
          <p>
            Website content is provided to help visitors understand our work. Contact us before
            reusing brand assets or project materials. Ownership and licensing of commissioned
            deliverables should be set out in the relevant project agreement.
          </p>
          <h2>Enquiries and external services</h2>
          <p>
            Please provide accurate information when contacting us. External links, including
            WhatsApp and social platforms, take you to services with their own terms and policies.
          </p>
          <h2>Website availability</h2>
          <p>
            Content may be updated as our services change. Confirm important project information
            with our team before relying on it.
          </p>
          <h2>Details to complete</h2>
          <p>
            Before these terms are published, confirm the legal entity name, business address,
            applicable jurisdiction, dispute process and the terms that apply to actual services.
          </p>
          <h2>Questions</h2>
          <p>
            For questions about this website or a proposed project, please
            <a href="contact.php">contact our team</a>.
          </p>
        </div>
      </section>
    </main>
    <?php component('footer'); ?> <?php require __DIR__ . '/includes/scripts.php'; ?>
  </body>
</html>
