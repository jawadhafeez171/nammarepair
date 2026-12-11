# NammaRepair.com

Mobile-first Next.js site for NammaRepair.com, a doorstep appliance repair service in Bengaluru. See [design.md](design.md) for the original brief.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Development server with live reload at http://localhost:3000 |
| `npm run build` | Production build (Vercel runs this automatically) |
| `npm start` | Serve the production build locally |
| `npm run typecheck` | Check TypeScript types |
| `npm run images` | Regenerate the WebP files in `public/img` from `design/source-images` (needs Python + Pillow) |

## Deploying to Vercel

1. Import the GitHub repository in Vercel. It detects Next.js, so no settings are needed.
2. In **Project → Settings → Environment Variables**, add `CALLBACK_WEBHOOK_URL` (see below).
3. Add your domain under **Project → Settings → Domains**.

## Before going live

- **Phone and WhatsApp numbers:** set them in [src/config/site.ts](src/config/site.ts). They are still `+91 00000 00000` placeholders.
- **Callback requests:** the overlay posts to `/api/callback/`, which checks the number and forwards the request to `CALLBACK_WEBHOOK_URL` as JSON. Use a Slack, Google Chat or Discord incoming webhook, a Google Apps Script web app that appends to a Sheet, or a Zapier/Make hook. Until it is set, the overlay shows an error and points people to Call/WhatsApp. It never shows a false confirmation. See [.env.example](.env.example).
- **Hours and site URL:** also in `src/config/site.ts`.
- **Privacy policy:** check [src/app/privacy-policy/page.tsx](src/app/privacy-policy/page.tsx) against where callback requests end up and how long you keep them. Update it before adding analytics or ad conversion tags.

## Layout

- `src/app/`: pages (App Router). `[appliance]/page.tsx` builds the three appliance pages; `api/callback/route.ts` is the callback endpoint.
- `src/components/`: header, contact bar, callback overlay, motion graphic, forms, tiles.
- `src/lib/appliances.ts`: appliances, page URLs, issues and WhatsApp message helpers.
- `src/config/site.ts`: business details.
- `src/app/globals.css`: all styles. Colour tokens and the marigold rule are at the top.
- `public/img/`: optimized photos, logo, favicons and share image. `next/image` serves them as AVIF/WebP at the right size.
- `design/`: brief mockups, source PNGs, logo and share-image templates (not deployed).

The font (Instrument Sans) is downloaded at build time by `next/font` and served from the site, so visitors make no requests to Google.
