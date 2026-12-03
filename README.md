# tem-php

A reusable PHP website template with shared components, a blog and alternative enquiry forms.

## Run locally

Requires PHP 7.4+ and a PHP-capable web server such as XAMPP/Apache. No Composer or npm installation is needed.

1. Place this project in your web server document root.
2. Open the project URL ending in `/index.php`.
3. For the current XAMPP folder, use `http://localhost/anjalidesign/mwb2/`.

Alternatively, from the project directory run `php -S localhost:8000` and open `http://localhost:8000`.

## Pages

- `index.php` - Home
- `about.php` - About
- `contact.php` - Contact
- `blog.php` - Blog listing
- `blog-details.php` - Article details (article slug in the URL fragment)
- `terms-and-conditions.php` - Editable draft terms
- `privacy-policy.php` - Editable draft privacy notice
- `cta-variants.php` - Compare the default CTA, Terminal form and Fill-in-the-blanks form

## Components and assets

PHP components live in `components/`; helpers and shared document markup live in `includes/`. See [COMPONENTS.md](COMPONENTS.md) for usage and options. Shared CSS is in `css/style.css`; optional CTA variants have separate scoped styles and scripts.

Contact/newsletter forms are demonstrations. CTA variants prepare messages for the visitor to send through WhatsApp or email. Replace placeholder contact details and review draft legal pages before publishing. Google Fonts are loaded externally.

## License

Copyright (c) 2026 iluAshish. All rights reserved.

This project is proprietary, not open source. Public visibility does not grant permission to copy, reuse, redistribute or resell the original template. See [LICENSE](LICENSE). For permission, contact the repository owner through https://github.com/iluAshish.

Third-party libraries retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Brand names, logos and other third-party assets remain subject to their respective owners' rights.
