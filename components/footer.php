<footer class="site-footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-5">
        <a class="brand mb-3" href="index.php"
          ><img
            class="page-style-9"
            src="img/logo.png"
            alt="Mighty Warners Technology LLC"
            width="190"
            height="38"
        /></a>
        <p class="page-style-10">
          Websites, marketing, software, automation and AI for brands that want to grow worldwide.
        </p>
      </div>
      <div class="col-6 col-lg-2">
        <h4>Company</h4>
        <ul class="list-unstyled d-grid gap-2">
          <li><a href="index.php#services">Services</a></li>
          <li><a href="index.php#work">Work</a></li>
          <li><a href="about.php">About us</a></li>
          <li><a href="contact.php">Contact</a></li>
          <li><a href="blog.php">Blog</a></li>
        </ul>
      </div>
      <div class="col-6 col-lg-2">
        <h4>Connect</h4>
        <ul class="list-unstyled d-grid gap-2">
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Instagram</a></li>
          <li><a href="#">X</a></li>
          <li><a href="contact.php">Contact</a></li>
        </ul>
      </div>
      <div class="col-lg-3">
        <h4>Newsletter</h4>
        <form class="d-flex gap-2" id="news">
          <input
            type="email"
            class="form-control foot-in"
            placeholder="Your email"
            aria-label="Email"
            required
          /><button class="btn btn-brand" type="submit">Join</button>
        </form>
        <p class="small mt-2 mb-0" id="newsMsg"></p>
      </div>
    </div>
    <p class="bigword" aria-hidden="true">Mighty Warners</p>
    <div class="page-style-11 foot-bottom d-flex flex-wrap justify-content-between gap-3 pt-4">
      <span
        >© <span id="yr"><?= date('Y') ?></span> Mighty Warners Technology LLC. All rights
        reserved.</span
      >
      <span class="d-flex gap-3"
        ><a href="privacy-policy.php">Privacy Policy</a
        ><a href="terms-and-conditions.php">Terms &amp; Conditions</a></span
      >
    </div>
  </div>
</footer>
