<?php
$ctaTitle = $options['title'] ?? "Ready to build something great?";
$ctaText = $options['text'] ?? 'Tell us what you have in mind. Let’s turn your next idea into a clear plan.';
$ctaLabel = $options['label'] ?? 'Start a project';
?>
<section class="band reusable-cta">
  <div class="container">
    <div class="cta-panel d-flex flex-wrap align-items-center justify-content-between gap-4">
      <div>
        <span class="kicker">Let's work together</span>
        <h2><?= e($ctaTitle) ?></h2>
        <p class="mb-0"><?= e($ctaText) ?></p>
      </div>
      <a class="btn btn-brand btn-lg" href="contact.php"><?= e($ctaLabel) ?></a>
    </div>
  </div>
</section>
