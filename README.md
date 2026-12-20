# ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ – Abhishek & Shubha

A static website (HTML, CSS and JavaScript only) for the wedding, in a modern design based on the printed card.
The earlier design, a close copy of the printed card, is kept in `versions/traditional/` (open `versions/traditional/index.html`).

```
index.html        all invitation wording, SEO tags, decorative SVG artwork
css/style.css     colours, layout, animations (palette variables at the top)
js/config.js      countdown time, Google Maps links, WhatsApp message
js/i18n.js        English translation + ಕನ್ನಡ / English switch
js/main.js        opening doors, countdown, scroll reveal, gold particles, sharing
assets/           favicon.svg, og-image.jpg (link preview made from the card)
```

## Before you publish: fill in these placeholders
| Where | What |
|---|---|
| `index.html`, search for `class="ph"` | Groom's parents, bride's parents, bride's home town, full address and PIN code of both venues |
| `index.html`, search for `YOUR-DOMAIN.com` (5 places) | Your real website address (needed for link previews) |
| `js/i18n.js`, search for `class="ph"` | The same placeholders in English |
| `js/config.js` → `maps.*.url` | Exact Google Maps pin links (right now they open a map search for the venue name) |

The map in the Venue section shows a search for `maps.temple.query` from `js/config.js`.

## Languages
Kannada is the default. Visitors can switch with the ಕನ್ನಡ / English button at the top right, and their choice is remembered. A link ending in `?lang=en` opens in English, and the WhatsApp button sends an English message and link while the page is in English.

## Deploy
Upload the whole folder as it is to Netlify (drag and drop), Vercel, GitHub Pages or any web host. No build step is needed. (The `.claude` folder is only for local preview and can be left out.)
