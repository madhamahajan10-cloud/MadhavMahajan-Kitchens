# Kora Spaces — Website Concept by Madhav Mahajan

A fictional demo brand interiors website concept created by **Madhav Mahajan** to demonstrate layout, mobile usability, and a WhatsApp-ready inquiry flow.

## Structure
- `index.html` — Page layout, authorship notice, concept gallery, design notes, and inquiry form
- `style.css` — Responsive styling, typography, mobile navigation drawer, and compact-phone breakpoints
- `script.js` — Single `WHATSAPP_NUMBER` configuration, mobile menu toggle, accessible gallery filters, and safe message preview/encoding

## Enabling WhatsApp for a Real Client
1. Open `script.js` and set `WHATSAPP_NUMBER` to the client's real number (digits only with country code, e.g. `'919876543210'`).
2. Replace the fictional demo brand name, copy, contact details, specifications, and stock imagery in `index.html`.
3. Update or remove the demo notice bar and footer credit as agreed with the client.

## Deployment
Push this folder to GitHub and import it on **Vercel** or **Netlify** (static site, no build command required). The CSS and JavaScript files use relative paths (`style.css` and `script.js`), but the photos load from Unsplash and the custom fonts load from Google Fonts. Both external services must be reachable for the photos and custom fonts to load; if Google Fonts is unavailable, the site falls back to system fonts.
