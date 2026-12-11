# NammaRepair.com

Static, mobile-first site for NammaRepair.com. See [design.md](design.md) for the brief.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Build into `dist/` and serve it at http://localhost:4321 |
| `npm run build` | Build into `dist/` (deploy this folder to any static host) |
| `npm run images` | Regenerate the WebP images in `src/assets/img` from `public/images` (needs Python + Pillow) |

No npm packages are needed.

## Before going live

Set these in [site.config.json](site.config.json). The build warns while they are missing.

- `phone.tel` / `phone.display`: the verified business number (currently a `+91 00000 00000` placeholder).
- `whatsapp`: the WhatsApp number in international format without `+`, e.g. `919876543210`.
- `callbackEndpoint`: a URL that accepts `POST` JSON `{ mobile, appliance, locality, page }` and returns a 2xx status. Until it is set, the callback overlay shows an error and points people to Call/WhatsApp. It never shows a false confirmation.
- `hours`: shown on About & Contact when set.
- `siteUrl`: used for canonical URLs and the sitemap.

Review the Privacy Policy text in [src/pages.mjs](src/pages.mjs) against how callback details are actually stored. Update it if you add analytics or ad conversion tags.

## Layout

- `src/data.mjs`: appliances, page URLs and issue lists
- `src/pages.mjs`: the eight pages
- `src/components.mjs`: header, contact bar, callback overlay, offer card, icons
- `src/assets/`: CSS, JS, self-hosted Instrument Sans (OFL) and optimized images
- `scripts/`: build, dev server and image optimizer
