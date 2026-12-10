# BISHOP website

A responsive static website built from the supplied Google Stitches export and design system. Open `index.html` locally to preview, or deploy the `bishop-site` folder to any static web host.

## Contact settings

Contact details are stored in `config.js`. The page displays email, a WhatsApp line, a call line, LinkedIn and Instagram. The inquiry form opens the visitor's email app with a prepared message; connect a hosted form endpoint if you want server-side delivery.

- `email`: professional inbox
- `whatsapp`: array of numbers with country codes
- `phone`: array of numbers with country codes for the clickable call lines
- `linkedin`, `instagram`: full profile URLs

The featured food promotional visuals were supplied by Mac Wisdom; the other portfolio samples are concept work, not client case studies. Replace concept samples with approved project imagery and real outcomes when available. The founder portrait supplied by you is used in the hero and profile sections.

## Files

- `index.html`: accessible page structure and metadata
- `styles.css`: responsive layout and visual design
- `script.js`: mobile menu, contact links, inquiry form and dynamic year
- `config.js`: contact settings
- `assets/`: founder portrait, supplied BISHOP logo, favicon and portfolio artwork

Fonts load from Google Fonts with system fallbacks. For fully self-hosted deployments, bundle the font files locally and adjust the stylesheet.

