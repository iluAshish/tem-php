<?php
$pageKey = 'blog';
$pageTitle = 'Blog | Mighty Warners';
$pageScripts = ['js/blog.js'];
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-blog">
    <?php component('header'); ?>

    <header class="page-head">
      <div class="container">
        <span class="kicker"><i></i> Insights</span>
        <h1>Ideas to grow your <span class="hl">brand online.</span></h1>
        <p class="lead mt-3 mb-4">
          Practical guides on websites, social media, automation and AI — written by the people who
          build them.
        </p>
        <label class="search d-block">
          <span class="visually-hidden">Search articles</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input type="search" class="form-control" id="q" placeholder="Search articles…" />
        </label>
      </div>
    </header>

    <section class="page-style-16 band">
      <div class="container">
        <div id="featured" class="mb-5"></div>
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <h2 class="h3 mb-0">All articles</h2>
          <div class="filters" id="cats" role="tablist"></div>
        </div>
        <div class="row g-4" id="grid"></div>
        <div class="empty mt-2" id="empty" hidden>
          <h3>No articles found</h3>
          <p class="mb-3">Try a different word or category.</p>
          <button class="btn btn-ghost" id="reset" type="button"> Clear filters </button>
        </div>
        <p class="sample mt-4 mb-0"> Sample articles — edit them in js/posts.js. </p>

        <div class="subscribe mt-5">
          <div class="row g-4 align-items-center">
            <div class="col-lg-6">
              <h2 class="h3">Get one useful growth tip every month</h2>
              <p class="mb-0">No spam. Unsubscribe anytime.</p>
            </div>
            <div class="col-lg-6">
              <form class="d-flex flex-wrap gap-2" id="sub">
                <input
                  type="email"
                  class="page-style-17 form-control flex-grow-1"
                  placeholder="you@company.com"
                  aria-label="Email"
                  required
                /><button class="btn btn-brand" type="submit">Subscribe</button>
              </form>
              <p class="small mt-2 mb-0" id="subMsg"></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <?php component('cta'); ?> <?php component('footer'); ?> <?php require __DIR__ .
    '/includes/scripts.php'; ?>
  </body>
</html>
