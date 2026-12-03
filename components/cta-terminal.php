<?php
// Variant 01. Include once per page; assets load automatically.
component_style('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&display=swap');
component_style('css/cta-terminal.css');
component_script('js/cta-terminal.js');
?>
<section
  class="terminal-cta"
  id="contact-terminal"
  data-wa-number="<?= e($options['whatsapp'] ?? '910000000000') ?>"
  data-email="<?= e($options['email'] ?? 'hello@mightywarners.com') ?>"
>
  <div class="wrap">
    <div class="head">
      <div
        ><span class="kicker"><i></i>Contact</span
        ><h2>Let's build something <span class="hl">great.</span></h2></div
      >
      <p
        >Answer a few quick questions right here in the terminal. Use <code>↑ ↓</code> and
        <code>Enter</code>, or just tap.</p
      >
    </div>

    <div class="term" id="term" role="region" aria-label="Project enquiry terminal">
      <div class="t-bar" aria-hidden="true"
        ><i></i><i></i><i></i><span>mightywarners — start-project.sh — zsh</span></div
      >
      <div class="t-body" id="tBody" aria-live="polite"></div>
    </div>
    <div class="t-foot" aria-hidden="true"
      ><span><b>↑ ↓</b> choose</span><span><b>enter</b> confirm</span
      ><span><b>back</b> previous question</span><span><b>restart</b> start over</span></div
    >
  </div>
  <noscript
    ><p>Please <a href="contact.php">use our contact page</a> to discuss your project.</p></noscript
  >
</section>
