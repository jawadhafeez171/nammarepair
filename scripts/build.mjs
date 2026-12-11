// Builds the static site into dist/. No dependencies: `node scripts/build.mjs`.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { callbackDialog, contactBar, esc, footer, header, sprite } from '../src/components.mjs';
import { clientData } from '../src/data.mjs';
import { pages } from '../src/pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const cfg = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));

/* ---------- Config checks ---------- */
const warnings = [];
if (/^\+?91?0+$/.test(cfg.phone.tel)) warnings.push('phone.tel is still the placeholder number.');
if (/^9?1?0+$/.test(cfg.whatsapp)) warnings.push('whatsapp is still the placeholder number.');
if (!cfg.callbackEndpoint) warnings.push('callbackEndpoint is empty: the callback form will show an error instead of submitting.');

/* ---------- Assets (content-hashed query for cache busting) ---------- */
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(join(ROOT, 'src', 'assets'), join(DIST, 'assets'), { recursive: true });
const version = (file) =>
  createHash('sha1').update(readFileSync(join(ROOT, 'src', 'assets', file))).digest('hex').slice(0, 8);
const cssHref = `/assets/site.css?v=${version('site.css')}`;
const jsSrc = `/assets/site.js?v=${version('site.js')}`;

const clientConfig = {
  whatsapp: cfg.whatsapp,
  callbackEndpoint: cfg.callbackEndpoint,
  appliances: clientData,
};

const layout = (page) => {
  const url = new URL(page.path, cfg.siteUrl).href;
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add('js')</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#FAF7F0">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NammaRepair.com">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${new URL('/assets/img/og-image.jpg', cfg.siteUrl).href}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="NammaRepair: washing machine, fridge and AC repair in Bengaluru. ₹199 doorstep inspection, credited toward repair.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/img/logo.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/img/favicon-32.png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${cssHref}">
<script>window.NR=${JSON.stringify(clientConfig)}</script>
<script src="${jsSrc}" defer></script>
</head>
<body${page.appliance ? ` data-appliance="${page.appliance}"` : ''}>
${sprite()}
<a class="skip-link" href="#main">Skip to content</a>
${header(page.path)}
<main id="main">
${page.body(cfg)}
</main>
${footer()}
${contactBar(cfg, page.appliance)}
${callbackDialog(cfg)}
</body>
</html>
`;
};

for (const page of pages) {
  const dir = join(DIST, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), layout(page));
}

writeFileSync(
  join(DIST, '404.html'),
  layout({
    path: '/404',
    title: 'Page not found | NammaRepair.com',
    description: 'This page could not be found.',
    body: () => `<section class="section"><div class="wrap prose"><h1 class="h1">Page not found</h1>
      <p>That page doesn’t exist. Go to the <a href="/">homepage</a> or <a href="/request-a-visit/">request a visit</a>.</p></div></section>`,
  })
);

writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${new URL(p.path, cfg.siteUrl).href}</loc></url>`).join('\n')}
</urlset>
`
);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', cfg.siteUrl).href}\n`);

console.log(`Built ${pages.length} pages into dist/`);
for (const w of warnings) console.warn(`  ⚠ site.config.json: ${w}`);
