# BISHOP website

A responsive static website built from the supplied Google Stitches export and design system. Open `index.html` locally to preview, or deploy the `bishop-site` folder to any static web host.

## Before publishing

The contact details in the brief were placeholders. Add the real values in `config.js`:

- `email`: professional inbox (enables the inquiry form to prepare an email)
- `instagram`, `linkedin`: full profile URLs
- `whatsapp`: number with country code, digits only (for example, country code + number; do not include `+`)

Until configured, social links stay hidden and the form explains that email setup is needed. The inquiry form uses the visitor's email app; connect a hosted form endpoint if you want server-side delivery without relying on that app.

The three portfolio cards are clearly labeled concept work, not client case studies. Replace these with approved project imagery and real outcomes when available. The founder portrait supplied by you is used in the hero and profile sections.

## Files

- `index.html`: accessible page structure and metadata
- `styles.css`: responsive layout and visual design
- `script.js`: mobile menu, inquiry form, dynamic year and configured social links
- `config.js`: contact settings
- `assets/`: founder portrait, supplied BISHOP logo and favicon

Fonts load from Google Fonts with system fallbacks. For fully self-hosted deployments, bundle the font files locally and adjust the stylesheet.


