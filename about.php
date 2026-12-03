<?php
$pageKey = 'about';
$pageTitle = 'About us | Mighty Warners';
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-about">
    <?php component('header'); ?>
    <header class="page-head">
      <div class="container">
        <span class="kicker">Our studio</span>
        <h1>One team. <span class="hl">Built around your growth.</span></h1>
        <p class="lead mt-3">
          We bring websites, marketing, software and automation together so your business can move
          forward with a clear plan.
        </p>
      </div>
    </header>
    <main>
      <section class="band">
        <div class="container">
          <div class="row g-4 g-lg-5">
            <div class="col-lg-5">
              <h2>From the first idea to the next stage.</h2>
            </div>
            <div class="col-lg-7">
              <p class="lead">
                Mighty Warners Technology works with brands on the things that connect their
                business to their customers.
              </p>
              <p>
                We design and build websites, create digital campaigns, develop custom software and
                connect everyday workflows with automation and AI. Our approach is practical:
                understand the problem, agree on a plan and build what helps.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section class="band">
        <div class="container">
          <h2 class="mb-4">What we bring to the table</h2>
          <div class="row g-4">
            <div class="col-md-4">
              <div class="info-card">
                <h3>Design &amp; development</h3>
                <p>
                  Websites, online stores, brand identities and software shaped around your
                  customers.
                </p>
                <a href="index.php#services">Explore our services</a>
              </div>
            </div>
            <div class="col-md-4">
              <div class="info-card">
                <h3>Marketing &amp; content</h3>
                <p>
                  Social media, search content and performance campaigns that support your business
                  goals.
                </p>
                <a href="index.php#work">See sample work</a>
              </div>
            </div>
            <div class="col-md-4">
              <div class="info-card">
                <h3>Automation &amp; AI</h3>
                <p>
                  Connected workflows, useful chatbots and tools that help your team spend time on
                  the work that matters.
                </p>
                <a href="contact.php">Discuss your idea</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="band">
        <div class="container info-content">
          <span class="kicker">How we work</span>
          <h2>A clear process, with room to collaborate.</h2>
          <p>
            We start by listening to your goals and constraints. Then we agree on scope, map the
            work and share progress as we build. After launch, we can help measure results and plan
            the next improvements.
          </p>
          <a class="btn btn-ghost mt-3" href="index.php#process">Our process</a>
        </div>
      </section>
    </main>
    <?php component('cta'); ?> <?php component('footer'); ?> <?php require __DIR__ .
    '/includes/scripts.php'; ?>
  </body>
</html>
