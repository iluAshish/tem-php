# PHP pages and reusable components

Run this folder through XAMPP/Apache and open `index.php` (PHP files do not run when opened directly from the filesystem).

Pages: `index.php`, `about.php`, `contact.php`, `blog.php`, `blog-details.php`, `terms-and-conditions.php`, `privacy-policy.php`.
Legacy HTML files have been removed. Use the PHP URLs directly; `blog-post.php` redirects to `blog-details.php`.

## Build a page

```php
<?php
$pageKey = 'example';
$pageTitle = 'Example | Mighty Warners';
$pageScripts = []; // Optional page-specific JavaScript.
require __DIR__ . '/includes/bootstrap.php';
?>
<!doctype html>
<html lang="en">
<head><?php require __DIR__ . '/includes/head.php'; ?></head>
<body>
<?php component('header'); ?>
<main>
  <!-- Your page content. -->
  <?php component('cta', ['title' => 'Have a project in mind?', 'label' => 'Talk to us']); ?>
  <?php component('whatsapp'); ?>
</main>
<?php component('footer'); ?>
<?php require __DIR__ . '/includes/scripts.php'; ?>
</body>
</html>
```

Use each component once per page because the form/chat controls use unique IDs. Put the WhatsApp component inside a container or column. The CTA component provides its own section/container. `contact-form` includes a complete contact section.

`includes/scripts.php` automatically loads the scripts registered by the WhatsApp and contact components. Include it after all page components. CTA accepts `title`, `text`, and `label` options, escaped for HTML; its button links to `contact.php`.

Edit shared markup in `components/`. Header/footer are rendered by PHP, so they no longer need JavaScript to appear. CSS stays in `css/style.css`. Shared navigation/newsletter behavior lives in `js/common.js`; page behavior is in `js/index.js`, `js/blog.js`, and `js/blog-post.js`. Contact and chat behavior live in `js/contact.js` and `js/whatsapp.js`.

Before public launch, replace placeholder contact details and the WhatsApp number/call links in `js/whatsapp.js`. Contact/newsletter forms remain demos; no submissions are sent. Terms and Privacy are editable drafts that need the owner's final business details and review.

## Hand-drawn process section

Use `<?php component('process'); ?>` once on a page, before `includes/scripts.php`. It registers `js/process.js`; styles are scoped in `css/style.css`. Edit the step content in `js/process.js`. The component includes only the supplied section, without demo spacer elements.

## CTA variants

Open `cta-variants.php` for the current CTA and Variant 01 (Terminal). Additional variants can be added to this gallery; live pages continue to use their current CTA.

```php
<?php component('cta-terminal', [
    'whatsapp' => '910000000000', // Replace with your real number.
    'email' => 'hello@mightywarners.com',
]); ?>
```

Use once per page before `includes/scripts.php`. Terminal styles/fonts and `js/cta-terminal.js` load automatically, separately from the default CTA. Styles are scoped in `css/cta-terminal.css`. The terminal prepares a brief and opens WhatsApp/email; the visitor must send it there. No backend submission or storage is added.

### Variant 02: Fill in the blanks

Preview at `cta-variants.php#blanks-variant`. Use `<?php component('cta-blanks'); ?>` once per page before `includes/scripts.php`. Optional `whatsapp` and `email` settings work like the Terminal variant. Styles and behavior are isolated in `css/cta-blanks.css` and `js/cta-blanks.js`. Name, email and phone are validated; a completed brief opens in WhatsApp/email for the visitor to send.
