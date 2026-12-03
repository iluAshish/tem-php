<?php
$pageKey = 'index';
$pageTitle = 'Mighty Warners Technology';
$pageScripts = ['js/index.js'];
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-index">
    <!-- ===================== NAVBAR ===================== -->
    <?php component('header'); ?>

    <!-- ===================== HERO ===================== -->

    <header class="hero" id="home">
      <div class="container">
        <div class="row align-items-center g-4 g-lg-5">
          <div class="col-lg-7">
            <span class="page-style-1 kicker in"><i></i>Digital growth studio · Worldwide</span>
            <h1>
              <span class="line"><span class="page-style-2">We design, build</span></span
              ><span class="line"
                ><span class="page-style-3">and grow <span class="hl">brands.</span></span></span
              >
            </h1>
            <p class="page-style-4 lead in">
              Websites, social media, custom software, automation and AI — one focused team that
              turns your ideas into measurable growth.
            </p>
            <div class="page-style-5 d-flex flex-wrap gap-3 in">
              <a href="#contact" class="btn btn-brand btn-lg">Start a project</a>
              <a href="#work" class="btn btn-ghost btn-lg">View our work</a>
            </div>
            <div class="page-style-6 hero-meta in">
              <span><b>150+</b>projects</span><span><b>12</b>countries</span
              ><span><b>4.9/5</b>client rating</span>
            </div>
            <p class="sample mt-2 mb-0"> Sample figures — replace with your real numbers. </p>
          </div>
          <div class="col-lg-5"><?php component('whatsapp'); ?></div>
        </div>
      </div>
    </header>

    <div class="mq" aria-hidden="true"><div class="track"></div></div>

    <!-- ===================== SERVICES ===================== -->

    <section class="band" id="services">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="kicker"><i></i>Services</span>
            <h2> Everything your brand needs, <span class="hl">in one place.</span> </h2>
          </div>
          <p>
            Strategy, design, engineering and marketing under one roof — so every part of your brand
            works together.
          </p>
        </div>
        <div class="svc-grid" id="svcGrid"></div>
      </div>
    </section>

    <!-- ===================== WORK ===================== -->

    <section class="band" id="work">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="kicker"><i></i>Selected work</span>
            <h2>Results that speak <span class="hl">for themselves.</span></h2>
          </div>
          <p>A few recent projects across web, marketing, automation and AI.</p>
        </div>
        <div class="row g-4" id="cases"></div>
        <p class="sample mt-3 mb-0">
          Sample case studies — replace with your own projects and results.
        </p>
      </div>
    </section>

    <!-- ===================== PROCESS ===================== -->

    <?php component('process'); ?>

    <!-- ===================== TESTIMONIAL ===================== -->

    <section class="band">
      <div class="container">
        <div class="quote-wrap">
          <span class="kicker"><i></i>Client words</span>
          <p class="quote" id="qText"></p>
          <div class="who" id="qWho"></div>
          <div class="qdots" id="qDots"></div>
          <p class="sample mt-3 mb-0">
            Placeholder testimonials — replace with real client quotes.
          </p>
        </div>
      </div>
    </section>

    <!-- ===================== PRICING ===================== -->

    <section class="band" id="pricing">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="kicker"><i></i>Pricing</span>
            <h2>Clear plans. <span class="hl">No surprises.</span></h2>
          </div>
          <div class="toggle" role="group" aria-label="Billing period">
            <button type="button" class="on" data-bill="m">Monthly</button
            ><button type="button" data-bill="y">Yearly −15%</button>
          </div>
        </div>
        <div class="plans" id="plans"></div>
        <p class="sample mt-3 mb-0"> Sample pricing in INR — edit the plans list in the script. </p>
      </div>
    </section>

    <!-- ===================== FAQ ===================== -->
    <section class="band" id="faq">
      <div class="container">
        <div class="row g-4 g-lg-5">
          <div class="col-lg-4">
            <span class="kicker"><i></i>FAQ</span>
            <h2>Questions, <span class="hl">answered.</span></h2>
          </div>
          <div class="col-lg-8"><div class="accordion" id="faqAcc"></div></div>
        </div>
      </div>
    </section>

    <!-- ===================== BLOG ===================== -->
    <section class="band" id="blog">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="kicker"><i></i>Insights</span>
            <h2>From the <span class="hl">blog.</span></h2>
          </div>
          <a href="blog.php" class="btn btn-ghost">All articles</a>
        </div>
        <div class="row g-4" id="latestPosts"></div>
      </div>
    </section>

    <!-- ===================== CONTACT ===================== -->

    <?php component('cta-terminal'); ?>

    <!-- ===================== FOOTER ===================== -->
    <?php component('footer'); ?> <?php require __DIR__ . '/includes/scripts.php'; ?>
  </body>
</html>
