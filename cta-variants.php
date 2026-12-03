<?php
$pageKey = 'cta-variants';
$pageTitle = 'CTA Variants | Mighty Warners';
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head
    ><?php require __DIR__ . '/includes/head.php'; ?></head
  >
  <body class="page-cta-variants">
    <?php component('header'); ?>
    <header class="page-head"
      ><div class="container"
        ><span class="kicker">CTA preview gallery</span
        ><h1>Find the right <span class="hl">conversation starter.</span></h1
        ><p class="lead mt-3"
          >Compare our current CTA with new form variants before choosing one for the website.</p
        ><nav class="d-flex flex-wrap gap-3 mt-4" aria-label="CTA variants"
          ><a class="btn btn-ghost" href="#current-cta">Current CTA</a
          ><a class="btn btn-brand" href="#terminal-variant">01 · Terminal form</a
          ><a class="btn btn-ghost" href="#blanks-variant">02 · Fill in the blanks</a></nav
        ></div
      ></header
    >
    <main>
      <div id="current-cta"
        ><div class="container"
          ><h2 class="h4">Current · Simple CTA</h2
          ><p>A short invitation linking to the contact page.</p></div
        ><?php component('cta'); ?></div
      >
      <div id="terminal-variant"
        ><div class="container"
          ><h2 class="h4">Variant 01 · Terminal form</h2
          ><p
            >A guided project brief with keyboard and tap controls. At the end, choose WhatsApp or
            email to open your brief.</p
          ><p class="sample"
            >Preview: WhatsApp uses a placeholder number. No enquiry is submitted automatically.</p
          ></div
        ><?php component('cta-terminal'); ?></div
      >
      <div id="blanks-variant">
        <div class="container">
          <h2 class="h4">Variant 02 · Fill in the blanks</h2>
          <p
            >Complete a short sentence with your project details, then open the brief in WhatsApp or
            email.</p
          >
          <p class="sample"
            >Preview: WhatsApp uses a placeholder number. No enquiry is submitted automatically.</p
          >
        </div>
        <?php component('cta-blanks'); ?>
      </div>
    </main>
    <?php component('footer'); ?> <?php require __DIR__ . '/includes/scripts.php'; ?>
  </body>
</html>
