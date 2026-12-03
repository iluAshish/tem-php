<?php
$pageKey = 'blog-post';
$pageTitle = 'Blog Details | Mighty Warners';
$pageScripts = ['js/blog-post.js'];
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
  <head>
    <?php require __DIR__ . '/includes/head.php'; ?>
  </head>
  <body class="page-blog-post">
    <div class="progress-bar-top" id="prog"></div>

    <?php component('header'); ?>

    <header class="page-head art-head">
      <div class="page-style-19 container">
        <div class="crumbs">
          <a href="index.php">Home</a> / <a href="blog.php">Blog</a> /
          <span id="crumbCat"></span>
        </div>
        <h1 id="title">Loading article…</h1>
        <div class="byline" id="byline"></div>
      </div>
    </header>

    <main class="page-style-20 band">
      <div class="page-style-21 container">
        <div class="cover mb-5" id="cover"></div>
        <div class="layout">
          <article>
            <div class="prose" id="body"></div>
            <nav class="pn" id="pn" aria-label="More articles"></nav>
          </article>
          <aside class="side">
            <div class="box toc" id="tocBox">
              <h4>In this article</h4>
              <div id="toc"></div>
            </div>
            <div class="box">
              <h4>Share</h4>
              <div class="share">
                <a id="shLi" href="#" rel="noopener">LinkedIn</a>
                <a id="shX" href="#" rel="noopener">X</a>
                <a id="shWa" href="#" rel="noopener">WhatsApp</a>
                <button type="button" id="copy">Copy link</button>
              </div>
            </div>
            <div class="box cta-mini">
              <h4>Need help with this?</h4>
              <p>Our team can plan and build it for you.</p>
              <a href="index.php#contact" class="page-style-22 btn w-100">Book a free call</a>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <section class="band band-alt">
      <div class="container">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <h2 class="mb-0">Related articles</h2>
          <a href="blog.php" class="btn btn-ghost">All articles</a>
        </div>
        <div class="row g-4" id="related"></div>
      </div>
    </section>

    <?php component('cta'); ?> <?php component('footer'); ?> <?php require __DIR__ .
    '/includes/scripts.php'; ?>
  </body>
</html>
