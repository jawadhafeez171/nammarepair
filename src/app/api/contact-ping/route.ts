// Instant Telegram alert when someone taps Call, WhatsApp or the email address on the site.
// Uses the same bot as callback requests (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID).
// Set CONTACT_ALERTS=off in Vercel to stop these alerts without a code change.
// Sends no personal details: only which button, where it was and on which page.

import { site } from '@/config/site';

const METHODS: Record<string, string> = { call: '📞 Call tapped', whatsapp: '💬 WhatsApp tapped', email: '✉️ Email tapped' };
const LOCATIONS: Record<string, string> = {
  header: 'header',
  top_strip: 'top strip',
  contact_bar: 'bottom bar / floating buttons',
  footer: 'footer',
  callback_dialog: 'callback form',
  page_hero: 'top of page',
  page_body: 'page content',
  visit_form: 'visit request form',
  coverage_form: 'coverage check form',
};
const PATH = /^\/[a-z0-9\-/]{0,80}$/;

// Best-effort abuse limit per server instance: a few alerts per visitor, and a ceiling overall.
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 6;
const OVERALL = 60;
const hits = new Map<string, number[]>();
let recent: number[] = [];

function allowed(ip: string) {
  const now = Date.now();
  recent = recent.filter((t) => now - t < WINDOW_MS);
  const mine = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (mine.length >= PER_IP || recent.length >= OVERALL) return false;
  mine.push(now);
  recent.push(now);
  hits.set(ip, mine);
  if (hits.size > 5000) hits.clear();
  return true;
}

const done = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  // Only from our own pages.
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== new URL(request.url).host) return new Response(null, { status: 403 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat || process.env.CONTACT_ALERTS === 'off') return done();

  let body: { method?: unknown; location?: unknown; path?: unknown };
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const title = typeof body.method === 'string' ? METHODS[body.method] : undefined;
  const where = typeof body.location === 'string' ? LOCATIONS[body.location] : undefined;
  const path = typeof body.path === 'string' && PATH.test(body.path) ? body.path : null;
  if (!title || !where || !path) return new Response(null, { status: 400 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (!allowed(ip)) return done();

  const text = [`${site.name} · ${title}`, `Page: ${path}`, `Button: ${where}`].join('\n');
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // Plain text (no parse_mode).
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('Contact alert: Telegram responded', res.status);
  } catch (err) {
    console.error('Contact alert failed:', err);
  }
  return done();
}
