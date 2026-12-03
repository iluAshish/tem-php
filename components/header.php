<nav class="navbar navbar-expand-lg fixed-top site-nav" id="nav">
  <div class="container">
    <a class="brand" href="index.php" aria-label="Mighty Warners Technology — home"
      ><img src="img/logo.png" alt="Mighty Warners Technology LLC" width="170" height="34"
    /></a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#menu"
      aria-controls="menu"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav mx-auto">
        <li class="nav-item">
          <a
            class="nav-link"
            href="<?= ($pageKey ?? '') === 'index' ? '#services' : 'index.php#services' ?>"
            >Services</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            href="<?= ($pageKey ?? '') === 'index' ? '#work' : 'index.php#work' ?>"
            >Work</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            href="<?= ($pageKey ?? '') === 'index' ? '#process' : 'index.php#process' ?>"
            >Process</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            href="<?= ($pageKey ?? '') === 'index' ? '#pricing' : 'index.php#pricing' ?>"
            >Pricing</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link <?= in_array($pageKey ?? '', ['blog', 'blog-post']) ? 'active' : '' ?>"
            href="blog.php"
            >Blog</a
          >
        </li>
        <li class="nav-item">
          <a class="nav-link <?= ($pageKey ?? '') === 'about' ? 'active' : '' ?>" href="about.php"
            >About</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link <?= ($pageKey ?? '') === 'contact' ? 'active' : '' ?>"
            href="contact.php"
            >Contact</a
          >
        </li>
      </ul>
      <a href="contact.php" class="btn btn-brand">Let's talk</a>
    </div>
  </div>
</nav>
