<?php component_script('js/contact.js'); ?>
<section class="band" id="contact">
  <div class="container">
    <div class="row g-4 g-lg-5">
      <div class="col-lg-5">
        <span class="kicker"><i></i>Contact</span>
        <h2>Let's build something <span class="hl">great.</span></h2>
        <p class="page-style-7 mt-3 mb-4">
          Tell us about your project. We reply within one business day with a plan, timeline and
          quote.
        </p>
        <div class="cinfo">
          <b>Email</b><a href="mailto:hello@mightywarners.com">hello@mightywarners.com</a>
        </div>
        <div class="cinfo"><b>Phone</b><a href="tel:+919315123094">+91 93151 23094</a></div>
        <div class="cinfo"><b>WhatsApp</b><a href="https://wa.me/919315123094" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
        <div class="page-style-8 cinfo">
          <b>Studio</b><span>India · Serving clients worldwide</span>
        </div>
      </div>
      <div class="col-lg-7">
        <form id="leadForm" novalidate>
          <p class="sample">Fields marked * are mandatory.</p>
          <div class="row g-4">
            <div class="col-sm-6">
              <label class="form-label" for="fName">Name*</label
              ><input class="form-control" id="fName" required placeholder="Your name" />
              <div class="invalid-feedback">Please enter your name.</div>
            </div>
            <div class="col-sm-6">
              <label class="form-label" for="fEmail">Email*</label
              ><input
                type="email"
                class="form-control"
                id="fEmail"
                required
                placeholder="you@company.com"
              />
              <div class="invalid-feedback">Enter a valid email.</div>
            </div>
            <div class="col-sm-6">
              <label class="form-label" for="fPhone">Phone*</label>
              <input type="tel" class="form-control" id="fPhone" required autocomplete="tel" placeholder="+91 98765 43210" pattern="[+]?[0-9\s()-]{10,20}" />
              <div class="invalid-feedback">Enter a valid phone number (10–15 digits).</div>
            </div>
            <div class="col-sm-6">
              <label class="form-label" for="fCo">Company</label
              ><input class="form-control" id="fCo" placeholder="Brand name" />
            </div>
            <div class="col-sm-6">
              <label class="form-label" for="fBudget">Budget</label>
              <select class="form-select" id="fBudget">
                <option>Under ₹50k</option>
                <option>₹50k – ₹2L</option>
                <option>₹2L – ₹5L</option>
                <option>₹5L+</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div class="col-12">
              <span class="form-label">Interested in</span>
              <div class="chips" id="chips"></div>
            </div>
            <div class="col-12">
              <label class="form-label" for="fMsg">Project details*</label
              ><textarea
                class="form-control"
                id="fMsg"
                required
                placeholder="Goals, timeline, links…"
              ></textarea>
              <div class="invalid-feedback"> Tell us a little about the project. </div>
            </div>
            <div class="col-12">
              <button class="btn btn-brand btn-lg" type="submit"> Send enquiry </button>
            </div>
          </div>
        </form>
        <div class="done" id="done">
          <h3>Form is ready to connect</h3>
          <p>
            This is a demo form. Hook it up to your email, CRM, Formspree or backend — nothing was
            actually sent.
          </p>
          <button class="btn btn-ghost" id="again" type="button"> Edit enquiry </button>
        </div>
      </div>
    </div>
  </div>
</section>
